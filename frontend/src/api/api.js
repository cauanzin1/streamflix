import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL + "/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("streamflix_token");
  if (token) {
    config.headers.Authorization = `Token ${token}`;
  }
  return config;
});

export const MovieAPI = {
  listMovies: (params = {}) => api.get("/movies/", { params }),
  getMovie: (id) => api.get(`/movies/${id}/`),
};

export const AuthAPI = {
  login: (credentials) => api.post("/auth/login/", credentials),
};

export const FavoritesAPI = {
  list: () => api.get("/favorites/"),
  add: (movieId) => api.post("/favorites/", { movie_id: movieId }),
  remove: (favoriteId) => api.delete(`/favorites/${favoriteId}/`),
};

export default api;
