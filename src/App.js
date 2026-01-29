import { BrowserRouter, Routes, Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import AppNavbar from "./components/AppNavbar";
import HomePage from "./pages/HomePage";
import AnimePage from "./pages/AnimePage";
import CartoonsPage from "./pages/CartoonsPage";
import MovieDetailsPage from "./pages/MovieDetailsPage";
import ActorsPage from "./pages/ActorsPage";
import ActorDetailsPage from "./pages/ActorDetailsPage";
import FavoritesPage from "./pages/FavoritesPage";
import TrendsPage from "./pages/TrendsPage";
import SeriesPage from "./pages/SeriesPage";

export default function App() {
return (
<BrowserRouter>
  <AppNavbar />
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/anime" element={<AnimePage />} />
    <Route path="/cartoons" element={<CartoonsPage />} />
    <Route path="/details/:mediaType/:id" element={<MovieDetailsPage />} />
    <Route path="/actors" element={<ActorsPage />} />
    <Route path="/actor/:id" element={<ActorDetailsPage />} />
    <Route path="/favorites" element={<FavoritesPage />} />
    <Route path="/trends" element={<TrendsPage />} />
    <Route path="/series" element={<SeriesPage />} />
  </Routes>
</BrowserRouter>
);
}
