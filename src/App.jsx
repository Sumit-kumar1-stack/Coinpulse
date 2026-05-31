import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Portfolio from "./pages/Portfolio";
import Favorites from "./pages/Favorites";

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <BrowserRouter>
      <div>
        {/* NAVBAR (THIS WAS MISSING) */}
        <Navbar />

        {/* THEME BUTTON */}
        <div style={{ padding: "10px" }}>
          <button
            onClick={() =>
              setTheme(theme === "dark" ? "light" : "dark")
            }
            style={{
              padding: "8px 12px",
              borderRadius: "8px",
              cursor: "pointer",
              border: "none"
            }}
          >
            {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
          </button>
        </div>

        {/* ROUTES */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;