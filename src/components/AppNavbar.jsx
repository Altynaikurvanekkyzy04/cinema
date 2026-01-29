import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function AppNavbar() {
const [q, setQ] = useState("");
const navigate = useNavigate();

  const handleChange = (e) => {
    const value = e.target.value;
    setQ(value);
    navigate(`/?search=${value}`);
  };

return (
<nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
<div className="container">
<NavLink className="navbar-brand fw-bold" to="/">🎬 TMDB</NavLink>
<div className="collapse navbar-collapse show">
<ul className="navbar-nav me-auto">
<li className="nav-item"><NavLink className="nav-link" to="/actors">Актёры</NavLink></li>
<li className="nav-item"><NavLink className="nav-link" to="/favorites">Избранное</NavLink></li>
</ul>
<ul className="navbar-nav me-auto mb-2 mb-lg-0">
  <li className="nav-item">
    <NavLink to="/" className="nav-link">Фильмы</NavLink>
  </li>

  <li className="nav-item dropdown">
   <button
  className="nav-link dropdown-toggle btn btn-link"
  data-bs-toggle="dropdown"
  type="button"
>
  Категории
</button>

    <ul className="dropdown-menu">
      <li>
        <NavLink className="dropdown-item" to="/anime">
          Аниме 🎌
        </NavLink>
      </li>
      <li>
        <NavLink className="dropdown-item" to="/cartoons">
          Мультфильмы 🐭
        </NavLink>
      </li>
      <li>
        <NavLink className="dropdown-item" to="/series">
          Сериалы 📺
        </NavLink>
      </li>
      <li>
        <NavLink className="dropdown-item" to="/trends">
          В тренде 🔥
        </NavLink>
      </li>
    </ul>
  </li>
</ul>

<form className="d-flex">
  <input
      type="text"
      value={q}
      onChange={handleChange}
      placeholder="Поиск..."
      className="form-control"
    />
</form>
</div>
</div>
</nav>
);
}
