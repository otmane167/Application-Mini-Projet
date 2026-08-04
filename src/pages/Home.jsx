import { Link } from "react-router-dom";
import { FiUserPlus, FiArrowRight } from "react-icons/fi";
import { colorFromName, initials, formatEntryId } from "../utils";

export default function Home({ users }) {
  const roleCounts = users.reduce((acc, u) => {
    const role = u.role || "Membre";
    acc[role] = (acc[role] || 0) + 1;
    return acc;
  }, {});

  const admins = roleCounts["Administrateur"] || 0;
  const recent = [...users].slice(-5).reverse();

  return (
    <div>
      <span className="page-eyebrow">Vue d'ensemble</span>
      <div className="page-header">
        <div>
          <h1>Tableau de bord</h1>
          <div className="page-header__sub">
            Un coup d'œil sur l'état actuel du registre d'équipe.
          </div>
        </div>
        <Link to="/users" className="btn btn-primary">
          <FiUserPlus /> Ajouter un membre
        </Link>
      </div>

      <div className="stat-grid">
        <div className="stat-card stat-card--accent">
          <div className="stat-card__label">Membres au total</div>
          <div className="stat-card__value">{users.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__label">Administrateurs</div>
          <div className="stat-card__value">{admins}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__label">Rôles distincts</div>
          <div className="stat-card__value">{Object.keys(roleCounts).length}</div>
        </div>
      </div>

      <div className="section">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h2 className="section__title">Dernières entrées</h2>
          <Link
            to="/users"
            style={{
              fontSize: 13,
              color: "var(--accent)",
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              gap: 4,
              textDecoration: "none",
            }}
          >
            Voir l'annuaire <FiArrowRight />
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state__glyph">§</div>
            <h3>Le registre est vide</h3>
            <p>Les membres que vous ajoutez apparaîtront ici.</p>
          </div>
        ) : (
          <table className="ledger">
            <thead>
              <tr>
                <th>Réf.</th>
                <th>Membre</th>
                <th>Email</th>
                <th>Rôle</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((u) => {
                const idx = users.findIndex((x) => x.id === u.id);
                return (
                  <tr key={u.id}>
                    <td className="ledger-id">{formatEntryId(idx)}</td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div
                          className="avatar"
                          style={{
                            width: 30,
                            height: 30,
                            fontSize: 12,
                            background: colorFromName(u.name),
                          }}
                        >
                          {initials(u.name)}
                        </div>
                        {u.name}
                      </div>
                    </td>
                    <td style={{ color: "var(--ink-500)" }}>{u.email}</td>
                    <td>{u.role || "Membre"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
