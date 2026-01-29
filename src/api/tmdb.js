export const API_KEY = "a5be7166361db3489c7fc1bb6f497254";
export const BASE_URL = "https://api.themoviedb.org/3";
export const IMG = "https://image.tmdb.org/t/p/w500";

export const getPopularMovies = async () =>
  fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`).then(r => r.json());

export const searchMovies = async (q) =>
  fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${q}`).then(r => r.json());

export const getMovieDetails = async (id) =>
  fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`).then(r => r.json());

export const getSimilarMovies = async (id) =>
  fetch(`${BASE_URL}/movie/${id}/similar?api_key=${API_KEY}`).then(r => r.json());

export const getActors = async () =>
  fetch(`${BASE_URL}/person/popular?api_key=${API_KEY}`).then(r => r.json());

export const getActorDetails = async (id) =>
  fetch(`${BASE_URL}/person/${id}?api_key=${API_KEY}`).then(r => r.json());

export async function getTrends(media = "movie", time = "week") {
  const res = await fetch(`${BASE_URL}/trending/${media}/${time}?api_key=${API_KEY}`);
  const data = await res.json();
  return data;
}

export async function getTVTrends(time = "week") {
  const res = await fetch(`${BASE_URL}/trending/tv/${time}?api_key=${API_KEY}`);
  const data = await res.json();
  return data;
}

export async function getAnimationTrends() {
  const res = await fetch(
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=16&sort_by=popularity.desc`
  );
  const data = await res.json();
  return data;
}

export async function getAnimeTrends() {
  const res = await fetch(
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=16&with_original_language=ja&sort_by=popularity.desc`
  );
  const data = await res.json();
  return data;
}

export const getMovieVideos = async (id) => {
  const res = await fetch(`${BASE_URL}/movie/${id}/videos?api_key=${API_KEY}&language=en-US`);
  return res.json();
};

// Универсальные функции для movie и tv
export const getMediaDetails = async (mediaType, id) =>
  fetch(`${BASE_URL}/${mediaType}/${id}?api_key=${API_KEY}`).then(r => r.json());

export const getSimilarMedia = async (mediaType, id) =>
  fetch(`${BASE_URL}/${mediaType}/${id}/similar?api_key=${API_KEY}`).then(r => r.json());

export const getMediaVideos = async (mediaType, id) => {
  const res = await fetch(`${BASE_URL}/${mediaType}/${id}/videos?api_key=${API_KEY}&language=en-US`);
  return res.json();
};