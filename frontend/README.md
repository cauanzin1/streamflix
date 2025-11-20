# StreamFlix Frontend (React + Vite)

Aplicação web inspirada em Netflix, consumindo um backend em Django com dados do TMDB.

## Como rodar

```bash
cd frontend

npm install

cp .env.example .env
# Se o backend estiver em outra URL, ajuste VITE_API_BASE_URL

npm run dev
```

Frontend espera o backend em http://localhost:8000/api
