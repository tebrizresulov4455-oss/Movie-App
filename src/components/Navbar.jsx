import { Link } from "react-router-dom"; // ✅ düzəliş: react-router-dom istifadə olunmalıdır
import "./Navbar.css";
import SearchForm from "./SearchForm";
import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext";

const Navbar = () => {
  const { theme } = useContext(ThemeContext);
  console.log(theme);

  return (
    <nav
      className={`navbar navbar-expand-lg  bg-${theme} border-bottom border-body`}
      data-bs-theme={theme}
    >
      <div className="container">
        <Link className="navbar-brand fw-bold text-white" to="/">
          🎬 Movie App
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div
          className="collapse navbar-collapse justify-content-end"
          id="navbarNav"
        >
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className="nav-link text-white" to="/">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/movies">
                Movies
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/popular">
                Popular
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/about">
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/login">
                Login
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/register">
                Register
              </Link>
            </li>
          </ul>
          <SearchForm />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
