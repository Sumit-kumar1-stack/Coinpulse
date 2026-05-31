import { Link } from "react-router-dom";
import "./Navbar.css";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Navbar() {

  const themeContext = useContext(ThemeContext);

  const theme = themeContext?.theme || "dark";
  const toggleTheme = themeContext?.toggleTheme || (() => {});

  return (
    <nav className="navbar">

      <h2 className="logo">CoinPulse</h2>

      <div className="nav-links">

        <Link to="/">Home</Link>
        <Link to="/favorites">Favorites</Link>
        <Link to="/portfolio">Portfolio</Link>

        <button onClick={toggleTheme}>
          {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
        </button>

      </div>

    </nav>
  );
}

export default Navbar;