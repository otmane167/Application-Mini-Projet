import { NavLink } from "react-router-dom";
import { FiGrid, FiUsers, FiX } from "react-icons/fi";

export default function Sidebar({ userCount, isOpen, onClose }) {
  const linkClass = ({ isActive }) =>
    "sidebar__link" + (isActive ? " is-active" : "");

  return (
    <>
      {isOpen && <div className="sidebar-scrim" onClick={onClose} />}

      <aside className={"sidebar" + (isOpen ? " is-open" : "")}>
        <div className="sidebar__brand">
          <span className="sidebar__name"></span>
        </div>
        <div className="sidebar__tag">Registre d'équipe</div>

        <nav className="sidebar__nav">
          <NavLink to="/" end className={linkClass} onClick={onClose}>
            <FiGrid /> Tableau de bord
          </NavLink>
          <NavLink to="/users" className={linkClass} onClick={onClose}>
            <FiUsers /> Annuaire
          </NavLink>
        </nav>

        <button
          className="icon-btn mobile-nav-toggle"
          style={{ position: "absolute", top: 18, right: 18 }}
          onClick={onClose}
          aria-label="Fermer le menu"
        >
          <FiX />
        </button>

        <div className="sidebar__footer">
          <span className="sidebar__count">{userCount}</span> membre
          {userCount === 1 ? "" : "s"} enregistré{userCount === 1 ? "" : "s"}
        </div>
      </aside>
    </>
  );
}
