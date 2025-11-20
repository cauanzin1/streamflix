import { useEffect, useState } from "react";
import { MovieAPI } from "../api/api";
import Banner from "../components/Banner";
import MovieCarousel from "../components/MovieCarousel";
import LoadingSpinner from "../components/LoadingSpinner";

export default function Home() {
  const [popular, setPopular] = useState([]);
  const [action, setAction] = useState([]);
  const [comedy, setComedy] = useState([]);
  const [drama, setDrama] = useState([]);
  const [horror, setHorror] = useState([]);
  const [romance, setRomance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError("");

const [popularRes, actionRes, comedyRes, dramaRes, horrorRes, romanceRes] =
  await Promise.all([
    MovieAPI.listMovies({}), // Populares
    MovieAPI.listMovies({ genre: "Action" }),
    MovieAPI.listMovies({ genre: "Comedy" }),
    MovieAPI.listMovies({ genre: "Drama" }),
    MovieAPI.listMovies({ genre: "Horror" }),
    MovieAPI.listMovies({ genre: "Romance" }),
  ]);

const getResults = (resp) => resp.data.results || resp.data;

setPopular(getResults(popularRes));
setAction(getResults(actionRes));
setComedy(getResults(comedyRes));
setDrama(getResults(dramaRes));
setHorror(getResults(horrorRes));
setRomance(getResults(romanceRes));

      } catch (err) {
        console.error("Erro ao carregar filmes:", err);
        setError(
          "Não foi possível carregar os filmes. Verifique se o backend Django está rodando, a TMDB_API_KEY está configurada e o VITE_API_BASE_URL está correto."
        );
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const featured = popular[0];

  return (
    <>
      {featured && <Banner movie={featured} />}

      {loading && !featured && (
        <div style={{ marginTop: "2rem" }}>
          <LoadingSpinner />
        </div>
      )}

      {error && (
        <p className="error" style={{ marginBottom: "1rem" }}>
          {error}
        </p>
      )}

<MovieCarousel title="Populares" movies={popular} loading={loading} />
<MovieCarousel title="Ação" movies={action} loading={loading} />
<MovieCarousel title="Comédia" movies={comedy} loading={loading} />
<MovieCarousel title="Drama" movies={drama} loading={loading} />
<MovieCarousel title="Terror" movies={horror} loading={loading} />
<MovieCarousel title="Romance" movies={romance} loading={loading} />
    </>
  );
}
