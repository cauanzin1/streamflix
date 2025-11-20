# StreamFlix - Plataforma de Streaming 🎬

## 📌 Descrição  
O **StreamFlix** é uma aplicação web completa inspirada na interface da Netflix.  
O projeto foi desenvolvido como avaliação final da disciplina de **Frameworks Front-End**, combinando um frontend moderno em React com um backend em Django que consome dados da API do TMDB.

A plataforma permite ao usuário navegar por categorias, buscar filmes, visualizar detalhes e gerenciar sua **Lista de Favoritos**.

---

## 🛠️ Tecnologias Utilizadas  

### **Frontend**
- React 18  
- React Router  
- Axios  
- CSS Modules / Styled Components  
- Vite  

### **Backend**
- Django 4  
- Django REST  
- Requests (TMDB API)  
- SQLite  

---

## 🚀 Funcionalidades  

✔ **Listagem de filmes** (TMDB)  
✔ **Carrosséis por categoria**  
✔ **Página de detalhes**  
✔ **Sistema de busca**  
✔ **Login de usuário**  
✔ **Adicionar / remover favoritos**  
✔ **Página “Minha Lista”**  
✔ **Filtros por gênero e ano**  
✔ **Integração completa com backend**  

---

## 🧩 Estrutura do Projeto  

- **backend/** → Django + TMDB + Favoritos  
- **frontend/** → React + Vite + API REST  
- **db.sqlite3** → Banco local  

---

## 🔧 Instalação e Execução  

### 📍 **Backend (Django)**

```bash
cd backend

# Criar ambiente virtual
python -m venv venv
venv\Scripts\Activate.ps1      # Windows
# source venv/bin/activate     # Linux/Mac

# Instalar dependências
pip install -r requirements.txt

# Definir variável de ambiente TMDB
$env:TMDB_API_KEY="sua_api_key_do_tmdb_aqui"

$env:TMDB_API_KEY="3510df0688ec0f4335461dd2246915ab"

# Migrar tabelas
python manage.py migrate

# Rodar servidor
python manage.py runserver

```
### 📍 **Frontend**

cd frontend

npm install

# Copiar env
cp .env.example .env

# Rodar projeto
npm run dev


👨‍💻 Autor

Cauã Ferreira
GitHub: (https://github.com/cauanzin1)