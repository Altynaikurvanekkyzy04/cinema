import { useEffect, useState } from "react";
import { getActors, IMG } from "../api/tmdb";
import { Link } from "react-router-dom";

export default function ActorsPage() {
  const [actors, setActors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getActors()
      .then(data => {
        setActors(data.results || []);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setActors([]); 
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center mt-4">Загрузка...</p>;
  if (!actors || actors.length === 0)
    return <p className="text-center mt-4 text-muted">Актёры не найдены</p>;

  return (
    <div className="container my-4">
      <h3 className="mb-4">🎭 Популярные актёры</h3>
      <div className="row">
        {actors.map(actor => (
          <div key={actor.id} className="col-lg-2 col-md-3 col-sm-4 col-6 mb-4">
            <div className="card h-100 shadow-sm text-center">
              <Link to={`/actor/${actor.id}`}>
                <img
                  src={actor.profile_path ? IMG + actor.profile_path : "/no-avatar.png"}
                  className="card-img-top rounded"
                  alt={actor.name}
                />
              </Link>
              <div className="card-body p-2">
                <h6 className="small fw-bold mb-1">{actor.name}</h6>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
