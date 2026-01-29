import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMediaDetails, getSimilarMedia, getMediaVideos, IMG } from "../api/tmdb";

export default function MovieDetailsPage() {
  const { mediaType, id } = useParams(); 
  const [media, setMedia] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [trailerKey, setTrailerKey] = useState("");
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    getMediaDetails(mediaType, id).then(setMedia);
    getSimilarMedia(mediaType, id).then(d => setSimilar(d.results || []));
    getMediaVideos(mediaType, id).then(data => {
      const trailer = data.results?.find(v => v.type === "Trailer" && v.site === "YouTube");
      if (trailer) setTrailerKey(trailer.key);
    });
  }, [mediaType, id]);

  const addFavorite = () => {
    const fav = JSON.parse(localStorage.getItem("favorites") || "[]");
    localStorage.setItem("favorites", JSON.stringify([...fav, { ...media, mediaType }]));
  };

  if (!media) return null;

  const title = media.title || media.name;
  const posterPath = media.poster_path;

  return (
    <div className="container my-4">
      <div className="row mb-4">
        <div className="col-md-4">
          <img 
            src={`https://image.tmdb.org/t/p/w500${posterPath}`}
            alt={title || 'Poster'}
            className="img-fluid"
          />
        </div>
        <div className="col-md-8">
          <h2>{title}</h2>
          <p>{media.overview}</p>
          <span className="badge bg-warning text-dark">⭐ {media.vote_average}</span>
          <br />
          <button className="btn btn-danger mt-3 me-2" onClick={addFavorite}>❤️ В избранное</button>
          {trailerKey && (
            <button className="btn btn-primary mt-3" onClick={() => setShowTrailer(true)}>
              ▶ Смотреть трейлер
            </button>
          )}
        </div>
      </div>

      <h4 className="mt-5 mb-3">🎬 Похожие {mediaType === 'movie' ? 'фильмы' : 'сериалы'}</h4>
      <div className="row">
        {similar.map(s => (
          <div key={s.id} className="col-lg-2 col-md-3 col-sm-4 col-6 mb-4">
            <div className="card h-100 shadow-sm">
              <img
                src={s.poster_path ? IMG + s.poster_path : "/no-poster.png"}
                className="card-img-top"
                alt={s.title || s.name}
              />
              <div className="card-body p-2">
                <h6 className="small fw-bold mb-1">{s.title || s.name}</h6>
                <span className="badge bg-warning text-dark">
                  ⭐ {s.vote_average?.toFixed(1)}
                </span>
                <br />
                <Link to={`/details/${mediaType}/${s.id}`} className="btn btn-sm btn-outline-primary mt-2">
                  Подробнее
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showTrailer && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.7)" }}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{title} — Трейлер</h5>
                <button type="button" className="btn-close" onClick={() => setShowTrailer(false)}></button>
              </div>
              <div className="modal-body">
                <div className="ratio ratio-16x9">
                  <iframe
                    src={`https://www.youtube.com/embed/${trailerKey}`}
                    title="Трейлер"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}