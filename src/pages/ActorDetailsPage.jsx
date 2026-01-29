import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getActorDetails, getActors, IMG } from "../api/tmdb";

export default function ActorDetailsPage() {
  const { id } = useParams();
  const [actor, setActor] = useState(null);
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    getActorDetails(id).then(setActor);
    getActors().then(data => {
      const recs = data.results.filter(a => a.id !== Number(id)).slice(0, 12);
      setRecommendations(recs);
    });
  }, [id]);

  if (!actor) return <p className="text-center mt-4">Загрузка...</p>;

  return (
    <div className="container my-4">
      <div className="row mb-5">
        <div className="col-md-4 text-center">
          <img
            src={actor.profile_path ? IMG + actor.profile_path : "/no-avatar.png"}
            className="img-fluid rounded shadow mb-3"
            alt={actor.name}
          />
        </div>

        <div className="col-md-8">
          <h2 className="fw-bold">{actor.name}</h2>
          <p className="text-muted">{actor.biography || "Биография отсутствует."}</p>
        </div>
      </div>
      <h4 className="mb-3">🎭 Рекомендуемые актёры</h4>

      <div className="row">
        {recommendations.map(rec => (
          <div key={rec.id} className="col-lg-2 col-md-3 col-sm-4 col-6 mb-4">
            <div className="card h-100 shadow-sm text-center">
              <Link to={`/actor/${rec.id}`}>
                <img
                  src={rec.profile_path ? IMG + rec.profile_path : "/no-avatar.png"}
                  className="card-img-top rounded"
                  alt={rec.name}
                />
              </Link>
              <div className="card-body p-2">
                <h6 className="small fw-bold mb-1">{rec.name}</h6>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
