import { useFavorites } from "../context/FavoritesContext";
import MovieCard from "../components/MovieCard";
import LoadingSpinner from "../components/LoadingSpinner";

export default function Profile() {
  const { favorites, loadingFavorites } = useFavorites();

  return (
    <section className="profile-page">
      <h1>Minha Lista</h1>
      {loadingFavorites ? (
        <LoadingSpinner />
      ) : favorites.length === 0 ? (
        <p>Você ainda não adicionou filmes aos favoritos.</p>
      ) : (
        <div className="catalog-grid">
          {favorites.map((fav) => (
            <MovieCard key={fav.id} movie={fav.movie} />
          ))}
        </div>
      )}
    </section>
  );
}
