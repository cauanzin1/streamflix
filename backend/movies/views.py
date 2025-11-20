import os
import json
import requests
from django.conf import settings
from django.http import JsonResponse, HttpResponseNotAllowed
from django.views.decorators.csrf import csrf_exempt
from .models import Favorite

TMDB_API_KEY = getattr(settings, "TMDB_API_KEY", os.environ.get("TMDB_API_KEY", ""))
TMDB_BASE_URL = getattr(settings, "TMDB_BASE_URL", "https://api.themoviedb.org/3")
TMDB_IMAGE_BASE = getattr(settings, "TMDB_IMAGE_BASE", "https://image.tmdb.org/t/p")

GENRE_MAP = {
    "Action": 28,
    "Comedy": 35,
    "Drama": 18,
    "Horror": 27,
    "Romance": 10749,
}


def tmdb_request(endpoint, params=None):
    if not TMDB_API_KEY:
        raise RuntimeError("TMDB_API_KEY não configurada nas variáveis de ambiente.")
    if params is None:
        params = {}
    params["api_key"] = TMDB_API_KEY
    params.setdefault("language", "pt-BR")
    url = f"{TMDB_BASE_URL}/{endpoint}"
    resp = requests.get(url, params=params, timeout=10)
    resp.raise_for_status()
    return resp.json()

def transform_movie(movie):
    poster_url = (
        f"{TMDB_IMAGE_BASE}/w500{movie['poster_path']}"
        if movie.get("poster_path")
        else None
    )
    backdrop_url = (
        f"{TMDB_IMAGE_BASE}/original{movie['backdrop_path']}"
        if movie.get("backdrop_path")
        else None
    )
    year = None
    if movie.get("release_date"):
        year = movie["release_date"][:4]

    return {
        "id": movie["id"],
        "title": movie.get("title") or movie.get("name"),
        "overview": movie.get("overview"),
        "year": year,
        "poster_url": poster_url,
        "backdrop_url": backdrop_url,
        "genre_ids": movie.get("genre_ids", []),
    }

def movie_list(request):
    search = request.GET.get("search")
    genre = request.GET.get("genre")
    year = request.GET.get("year")
    page = request.GET.get("page", "1")

    try:
        if search:
            data = tmdb_request(
                "search/movie",
                {"query": search, "page": page, "include_adult": False},
            )
        else:
            params = {
                "sort_by": "popularity.desc",
                "page": page,
                "include_adult": False,
            }

            if genre:
                tmdb_genre_id = GENRE_MAP.get(genre, None)
                if tmdb_genre_id:
                    params["with_genres"] = tmdb_genre_id
                else:
                    params["with_genres"] = genre

            if year:
                params["primary_release_year"] = year

            data = tmdb_request("discover/movie", params)

        results = [transform_movie(m) for m in data.get("results", [])]

        return JsonResponse(
            {
                "results": results,
                "page": data.get("page"),
                "total_pages": data.get("total_pages"),
            }
        )
    except requests.HTTPError as e:
        return JsonResponse(
            {"detail": "Erro ao buscar filmes no TMDB", "error": str(e)},
            status=502,
        )
    except Exception as e:
        return JsonResponse(
            {"detail": "Erro inesperado no servidor", "error": str(e)},
            status=500,
        )

def movie_detail(request, tmdb_id: int):
    try:
        movie = tmdb_request(f"movie/{tmdb_id}")
        transformed = transform_movie(movie)
        transformed["genres"] = movie.get("genres", [])
        transformed["runtime"] = movie.get("runtime")
        transformed["tagline"] = movie.get("tagline")
        return JsonResponse(transformed)
    except requests.HTTPError as e:
        return JsonResponse(
            {"detail": "Filme não encontrado no TMDB", "error": str(e)},
            status=404,
        )
    except Exception as e:
        return JsonResponse(
            {"detail": "Erro inesperado no servidor", "error": str(e)},
            status=500,
        )

@csrf_exempt
def login_view(request):
    if request.method != "POST":
        return HttpResponseNotAllowed(["POST"])
    try:
        data = json.loads(request.body.decode("utf-8"))
    except Exception:
        data = {}
    username = data.get("username") or "usuario"
    # Login de exemplo: não verifica senha, só devolve token fixo
    return JsonResponse(
        {
            "token": "dummy-token",
            "user": {
                "username": username,
            },
        }
    )

@csrf_exempt
def favorites_list_create(request):
    if request.method == "GET":
        # Devolve todos os favoritos com os dados completos do filme (via TMDB)
        favorites = []
        for fav in Favorite.objects.all().order_by("-created_at"):
            try:
                movie = tmdb_request(f"movie/{fav.movie_id}")
                movie_data = transform_movie(movie)
            except Exception:
                # se der erro ao buscar esse filme, pula, mas não quebra tudo
                continue

            favorites.append(
                {
                    "id": fav.id,
                    "movie": movie_data,
                }
            )
        return JsonResponse(favorites, safe=False)

    if request.method == "POST":
        try:
            data = json.loads(request.body.decode("utf-8"))
        except Exception:
            data = {}
        movie_id = data.get("movie_id")
        if not movie_id:
            return JsonResponse({"detail": "movie_id é obrigatório"}, status=400)
        # Buscar filme no TMDB para obter todos os dados
        try:
            movie = tmdb_request(f"movie/{movie_id}")
            movie_data = transform_movie(movie)
            fav = Favorite.objects.create(
                movie_id=movie_id,
                movie_title=movie.get("title") or movie.get("name") or "Sem título",
            )
            return JsonResponse(
                {
                    "id": fav.id,
                    "movie": movie_data,
                },
                status=201,
            )
        except Exception as e:
            return JsonResponse(
                {"detail": "Erro ao adicionar favorito", "error": str(e)},
                status=500,
            )

    return HttpResponseNotAllowed(["GET", "POST"])


@csrf_exempt
def favorites_delete(request, pk: int):
    if request.method != "DELETE":
        return HttpResponseNotAllowed(["DELETE"])
    try:
        fav = Favorite.objects.get(pk=pk)
        fav.delete()
        return JsonResponse({}, status=204, safe=False)
    except Favorite.DoesNotExist:
        return JsonResponse({"detail": "Favorito não encontrado"}, status=404)
    except Exception as e:
        return JsonResponse(
            {"detail": "Erro ao remover favorito", "error": str(e)},
            status=500,
        )
