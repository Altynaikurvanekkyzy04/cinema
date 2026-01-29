import { Link } from "react-router-dom";
import { IMG } from "../api/tmdb";
import { useState } from "react";

export default function FavoritesPage() {
  const [fav, setFav] = useState(
    JSON.parse(localStorage.getItem("favorites") || "[]")
  );

  const removeFavorite = (id) => {
    const updated = fav.filter(f => f.id !== id);
    setFav(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  if (!fav.length) {
    return (
      <div className="container my-4">
        <h3>❤️ Избранные фильмы</h3>
        <p className="text-muted">Пока нет избранных фильмов</p>
      </div>
    );
  }

  return (
    <div className="container my-4">
      <h3 className="mb-4">❤️ Избранные фильмы</h3>

      <div className="row">
        {fav.map(f => (
          <div key={f.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
            <div className="card h-100 shadow-sm">

              <Link to={`/movie/${f.id}`}>
                <img
                  src={f.poster_path ? IMG + f.poster_path : "/no-poster.png"}
                  className="card-img-top"
                  alt={f.title}
                />
              </Link>

              <div className="card-body d-flex flex-column">
                <h6 className="fw-bold">{f.title}</h6>

                <span className="badge bg-warning text-dark mb-2">
                  ⭐ {f.vote_average?.toFixed(1)}
                </span>

                <div className="d-flex gap-2 mt-auto">
                  <Link
                    to={`/movie/${f.id}`}
                    className="btn btn-sm btn-outline-primary w-100"
                  >
                    Подробнее
                  </Link>

                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => removeFavorite(f.id)}
                  >
                    ❌
                  </button>
                </div>

              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
