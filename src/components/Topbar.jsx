import { FiMenu, FiMoon, FiSun } from "react-icons/fi";

export default function Topbar({ onMenuClick, theme, onToggleTheme }) {
  return (
    <div className="topbar">
      <button
        className="icon-btn mobile-nav-toggle"
        onClick={onMenuClick}
        aria-label="Ouvrir le menu"
      >
        <FiMenu />
      </button>

      <div style={{ flex: 1 }} />

      <div className="topbar__actions">
        <button
          className="icon-btn"
          onClick={onToggleTheme}
          aria-label="Changer de thème"
          title={theme === "dark" ? "Passer en clair" : "Passer en sombre"}
        >
          {theme === "dark" ? <FiSun /> : <FiMoon />}
        </button>
      </div>
    </div>
  );
}
