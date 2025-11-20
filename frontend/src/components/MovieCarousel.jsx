import MovieCard from "./MovieCard";

export default function MovieCarousel({ title, movies, loading }) {
  return (
    <section className="carousel">
      <h2>{title}</h2>
      {loading ? (
        <div className="carousel-loading">Carregando...</div>
      ) : (
        <div className="carousel-list">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </section>
  );
}
