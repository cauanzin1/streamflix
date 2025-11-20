import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { MovieAPI } from "../api/api";
import LoadingSpinner from "../components/LoadingSpinner";
import { useFavorites } from "../context/FavoritesContext";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { favorites, addFavorite, removeFavorite } = useFavorites();

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError("");
        const { data } = await MovieAPI.getMovie(id);
        setMovie(data);
      } catch (err) {
        console.error(err);
        setError("Não foi possível carregar detalhes do filme.");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const favoriteEntry =
    movie && favorites.find((fav) => fav.movie.id === movie.id);
  const isFav = Boolean(favoriteEntry);

  const handleToggleFavorite = async () => {
    if (!movie) return;
    try {
      if (isFav) {
        await removeFavorite(favoriteEntry.id);
      } else {
        await addFavorite(movie.id);
      }
    } catch (err) {
      alert("Erro ao atualizar Minha Lista");
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <p className="error">{error}</p>;
  if (!movie) return <p>Filme não encontrado.</p>;

  const poster =
    movie.poster_url || movie.poster || movie.image || movie.cover || "";
  const title = movie.title || movie.name || movie.original_title || "Sem título";
  const year = movie.year || movie.release_year || movie.release_date || "";
  const overview = movie.overview || movie.description || "";

  const genres =
    movie.genres && Array.isArray(movie.genres)
      ? movie.genres.map((g) => g.name).join(", ")
      : "";

  return (
    <section className="movie-details">
      <div className="movie-details-poster">
        {poster && <img src={poster} alt={title} />}
      </div>
      <div className="movie-details-info">
        <h1>{title}</h1>
        {overview && <p>{overview}</p>}
        {year && (
          <p>
            <strong>Ano:</strong> {year}
          </p>
        )}
        {genres && (
          <p>
            <strong>Gênero:</strong> {genres}
          </p>
        )}
        <div className="actions">
          <button className="btn-primary">▶ Assistir (simulado)</button>
          <button className="btn-secondary" onClick={handleToggleFavorite}>
            {isFav ? "Remover da Minha Lista" : "Adicionar à Minha Lista"}
          </button>
        </div>
      </div>
    </section>
  );
}
