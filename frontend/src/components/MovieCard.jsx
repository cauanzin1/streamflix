import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

export default function MovieCard({ movie }) {
  const { favorites, addFavorite, removeFavorite } = useFavorites();

  const favoriteEntry = favorites.find((fav) => fav.movie.id === movie.id);
  const isFav = Boolean(favoriteEntry);

  const handleToggleFavorite = async (e) => {
    e.preventDefault();
    try {
      if (isFav) {
        await removeFavorite(favoriteEntry.id);
      } else {
        await addFavorite(movie.id);
      }
    } catch (err) {
      alert("Erro ao atualizar favoritos");
    }
  };

  const poster =
    movie.poster_url || movie.poster || movie.image || movie.cover || "";
  const title = movie.title || movie.name || movie.original_title || "Sem título";
  const year = movie.year || movie.release_year || movie.release_date || "";

  return (
    <Link to={`/movie/${movie.id}`} className="movie-card">
      {poster && <img src={poster} alt={title} />}
      <div className="movie-info">
        <h3>{title}</h3>
        {year && <span>{year}</span>}
      </div>
      <button
        className={`fav-btn ${isFav ? "fav-btn--active" : ""}`}
        onClick={handleToggleFavorite}
      >
        {isFav ? "♥" : "♡"}
      </button>
    </Link>
  );
}
