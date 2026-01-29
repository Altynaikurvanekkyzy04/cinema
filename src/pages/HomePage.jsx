import { useEffect, useState } from "react";
import { getPopularMovies, searchMovies } from "../api/tmdb";
import { useSearchParams } from "react-router-dom";
import MovieCard from "../components/MovieCard";

export default function HomePage() {
  const [movies, setMovies] = useState([]);
  const [params] = useSearchParams();

  useEffect(() => {
    const q = params.get("search");
    (q ? searchMovies(q) : getPopularMovies()).then(d => setMovies(d.results || []));
  }, [params]);

  return (
    <div className="container my-4">
      <h3 className="mb-4">🔥 Популярные фильмы</h3>
      <div className="row">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}