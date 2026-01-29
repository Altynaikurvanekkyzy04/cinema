import { useEffect, useState } from "react";
import { getAnimationTrends } from "../api/tmdb";
import MovieCard from "../components/MovieCard";

export default function CartoonsPage() {
  const [cartoons, setCartoons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAnimationTrends().then(data => {
      setCartoons(data.results || []);
      setLoading(false);
    });
  }, []);

  if (loading) return <p className="text-center mt-4">Загрузка...</p>;
  if (!cartoons.length) return <p className="text-center mt-4">Мультфильмы не найдены</p>;

  return (
    <div className="container my-4">
      <h3 className="mb-4">🎨 Мультфильмы</h3>
      <div className="row">
        {cartoons.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}