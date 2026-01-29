import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  return (
    <div className="col-lg-3 col-md-4 col-sm-6 mb-4">
      <div className="card h-100 shadow-sm">
        <img 
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title || 'Movie poster'}
          className="card-img-top"
        />
        <div className="card-body d-flex flex-column">
          <h6 className="fw-bold">{movie.title}</h6>
          <span className="badge bg-warning text-dark mb-2">⭐ {movie.vote_average?.toFixed(1)}</span>
          <Link to={`/details/movie/${movie.id}`} className="btn btn-sm btn-outline-primary mt-auto">
            Подробнее
          </Link>
        </div>
      </div>
    </div>
  );
}