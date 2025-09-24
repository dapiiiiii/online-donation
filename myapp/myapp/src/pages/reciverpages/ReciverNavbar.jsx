import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { protectPage } from "../../authri";
import "bootstrap/dist/css/bootstrap.min.css";

export default function ReceiverHeader({
  darkMode,
  setDarkMode,
  language,
  setLanguage,
  title = "📦 Receiver Dashboard"
}) {
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    protectPage();

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDark = () => setDarkMode(!darkMode);

  const toggleLang = () => {
    const newLang = language === "en" ? "am" : "en";
    setLanguage(newLang);
    localStorage.setItem("language", newLang);
  };

  const logoutUser = () => {
    localStorage.clear();
    navigate("/login");
  };

  const t = {
    en: {
      dashboard: "Dashboard",
      donations: "Donations",
      history: "History",
      settings: "Settings",
      logout: "Logout",
      language: "Amharic"
    },
    am: {
      dashboard: "መድረክ",
      donations: "ስጦታዎች",
      history: "ታሪክ",
      settings: "ቅንብሮች",
      logout: "ውጣ",
      language: "English"
    }
  }[language];

  return (
    <div className={`mb-4 ${darkMode ? "text-light" : "text-dark"}`}>
      <nav
        className={`navbar navbar-expand-lg ${
          darkMode ? "navbar-dark bg-dark" : "navbar-light bg-light"
        } shadow rounded`}
      >
        <div className="container-fluid d-flex justify-content-between align-items-center">
          <span className="navbar-brand fw-bold">{title}</span>

          <div className="d-flex gap-2 align-items-center">
            <button
              onClick={toggleDark}
              className="btn btn-outline-secondary btn-sm"
              title="Toggle Dark Mode"
            >
              {darkMode ? "☀️" : "🌙"}
            </button>

            <button
              onClick={toggleLang}
              className="btn btn-outline-secondary btn-sm"
              title="Switch Language"
            >
              {t.language}
            </button>

            {/* React-controlled Dropdown */}
            <div className="dropdown" ref={dropdownRef}>
              <button
                className="btn btn-outline-secondary btn-sm dropdown-toggle"
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                ⚙
              </button>
              {dropdownOpen && (
                <ul
                  className="dropdown-menu dropdown-menu-end show"
                  style={{ right: 0, left: "auto" }}
                >
                  <li>
                    <button
                      className="dropdown-item"
                      onClick={() => {
                        navigate("/reciverdashboard");
                        setDropdownOpen(false);
                      }}
                    >
                      {t.dashboard}
                    </button>
                  </li>
                  <li>
                    <button
                      className="dropdown-item"
                      onClick={() => {
                        navigate("/reciversettings");
                        setDropdownOpen(false);
                      }}
                    >
                      {t.settings}
                    </button>
                  </li>
                  <li>
                    <button
                      className="dropdown-item text-danger"
                      onClick={() => {
                        logoutUser();
                        setDropdownOpen(false);
                      }}
                    >
                      {t.logout}
                    </button>
                  </li>
                </ul>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Navigation Buttons */}
      <div className="d-flex flex-wrap gap-2 mt-3">
        <button
          className="btn btn-outline-primary btn-sm"
          onClick={() => navigate("/reciverdashboard")}
        >
          📊 {t.dashboard}
        </button>
        <button
          className="btn btn-outline-primary btn-sm"
          onClick={() => navigate("/reciverdonations")}
        >
          📦 {t.donations}
        </button>
        <button
          className="btn btn-outline-primary btn-sm"
          onClick={() => navigate("/reciverhistory")}
        >
          📜 {t.history}
        </button>
       
         <button
          className="btn btn-outline-primary btn-sm"
          onClick={() => navigate("/createevent")}
        >
          Create Event
        </button>
        <button
          className="btn btn-outline-danger btn-sm"
          onClick={logoutUser}
        >
          🚪 {t.logout}
        </button>
      </div>
    </div>
  );
}
