import { useEffect, useState } from "react";
import { getAnimeTrends } from "../api/tmdb";
import MovieCard from "../components/MovieCard";

export default function AnimePage() {
  const [anime, setAnime] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAnimeTrends().then(data => {
      setAnime(data.results || []);
      setLoading(false);
    });
  }, []);

  if (loading) return <p className="text-center mt-4">Загрузка...</p>;
  if (!anime.length) return <p className="text-center mt-4">Аниме не найдено</p>;

  return (
    <div className="container my-4">
      <h3 className="mb-4">🎌 Аниме</h3>
      <div className="row">
        {anime.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}