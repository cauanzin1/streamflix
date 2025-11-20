export default function Banner({ movie }) {
  if (!movie) return null;

  const bg =
    movie.backdrop_url ||
    movie.poster_url ||
    movie.image ||
    movie.backdrop ||
    "";

  return (
    <section className="banner">
      <div
        className="banner-bg"
        style={{
          backgroundImage: bg ? `url(${bg})` : "none",
        }}
      />
      <div className="banner-content">
        <h1>{movie.title || movie.name}</h1>
        {movie.overview && <p>{movie.overview}</p>}
        <div className="banner-actions">
          <button className="btn-primary">Assistir</button>
          <button className="btn-secondary">Mais informações</button>
        </div>
      </div>
    </section>
  );
}
