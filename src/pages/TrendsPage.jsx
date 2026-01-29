import { useEffect, useState } from "react";
import { getTrends } from "../api/tmdb";
import MovieCard from "../components/MovieCard";

export default function TrendsPage() {
  const [trends, setTrends] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTrends().then(data => {
      setTrends(data.results || []);
      setLoading(false);
    });
  }, []);

  if (loading) return <p className="text-center mt-4">Загрузка...</p>;
  if (!trends.length) return <p className="text-center mt-4">Тренды не найдены</p>;

  return (
    <div className="container my-4">
      <h3 className="mb-4">🎉 Тренды</h3>
      <div className="row">
        {trends.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}