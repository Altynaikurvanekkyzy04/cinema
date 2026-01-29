import { useEffect, useState } from "react";
import { getTVTrends } from "../api/tmdb";
import TVCard from "../components/TVCard";

export default function SeriesPage() {
  const [series, setSeries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTVTrends().then(data => {
      setSeries(data.results || []);
      setLoading(false);
    });
  }, []);

  if (loading) return <p className="text-center mt-4">Загрузка...</p>;
  if (!series.length) return <p className="text-center mt-4">Сериалы не найдены</p>;

  return (
    <div className="container my-4">
      <h3 className="mb-4">📺 Популярные сериалы</h3>
      <div className="row">
        {series.map(show => (
          <TVCard key={show.id} show={show} />
        ))}
      </div>
    </div>
  );
}