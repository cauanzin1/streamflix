import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { MovieAPI } from "../api/api";
import MovieCard from "../components/MovieCard";
import LoadingSpinner from "../components/LoadingSpinner";

export default function Catalog() {
  const [params, setParams] = useSearchParams();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const search = params.get("search") || "";
  const genre = params.get("genre") || "";
  const year = params.get("year") || "";

  const fetchMovies = async (pageToLoad = 1, append = false) => {
    setLoading(true);
    try {
      const { data } = await MovieAPI.listMovies({
        search,
        genre,
        year,
        page: pageToLoad,
      });
      const results = data.results || data;
      setHasMore(Boolean(data.next) || pageToLoad < (data.total_pages || 1));
      setMovies((prev) => (append ? [...prev, ...results] : results));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setPage(1);
    fetchMovies(1, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, genre, year]);

  const handleFilterChange = (newGenre, newYear) => {
    const newParams = new URLSearchParams(params);
    if (newGenre) newParams.set("genre", newGenre);
    else newParams.delete("genre");

    if (newYear) newParams.set("year", newYear);
    else newParams.delete("year");

    setParams(newParams);
  };

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchMovies(nextPage, true);
  };

  return (
    <section className="catalog">
      <h1>Catálogo de Filmes</h1>

      <div className="filters">
<select
  value={genre}
  onChange={(e) => handleFilterChange(e.target.value, year)}
>
  <option value="">Todos os gêneros</option>
  <option value="Action">Ação</option>
  <option value="Comedy">Comédia</option>
  <option value="Drama">Drama</option>
  <option value="Horror">Terror</option>
  <option value="Romance">Romance</option> {/* 👈 NOVO */}
</select>


        <select
          value={year}
          onChange={(e) => handleFilterChange(genre, e.target.value)}
        >
          <option value="">Todos os anos</option>
          <option value="2024">2024</option>
          <option value="2023">2023</option>
          <option value="2022">2022</option>
        </select>
      </div>

      {loading && movies.length === 0 ? (
        <LoadingSpinner />
      ) : (
        <div className="catalog-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}

      {hasMore && (
        <button className="btn-secondary" onClick={loadMore} disabled={loading}>
          {loading ? "Carregando..." : "Carregar mais"}
        </button>
      )}
    </section>
  );
}
