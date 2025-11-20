# StreamFlix Backend (Django + TMDB)

Backend em Django que expõe os endpoints:

- GET /api/movies/        -> lista filmes do TMDB
- GET /api/movies/<id>/   -> detalhes do filme (id do TMDB)
- POST /api/auth/login/   -> login de exemplo, retorna token dummy
- GET /api/favorites/     -> lista favoritos (salvos no SQLite)
- POST /api/favorites/    -> adiciona favorito a partir de movie_id (TMDB)
- DELETE /api/favorites/<id>/ -> remove favorito

## Como rodar

```bash
cd backend

python -m venv venv
# Linux/macOS:
source venv/bin/activate
# Windows (PowerShell):
# venv\Scripts\Activate.ps1

pip install -r requirements.txt

export TMDB_API_KEY="SUA_CHAVE_DO_TMDB"
# Windows (PowerShell):
# $env:TMDB_API_KEY="SUA_CHAVE_DO_TMDB"

python manage.py migrate
python manage.py runserver
```

O servidor ficará em: http://localhost:8000
