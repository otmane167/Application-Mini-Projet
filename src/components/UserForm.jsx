import { useState } from "react";
import { isValidEmail, isValidName } from "../utils";

const ROLES = ["Membre", "Administrateur", "Invité"];

export default function UserForm({ editUser, existingUsers, onSave, onClose }) {

  const [name, setName] = useState(() => editUser?.name || "");
  const [email, setEmail] = useState(() => editUser?.email || "");
  const [role, setRole] = useState(() => editUser?.role || "Membre");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (!isValidName(name)) {
      next.name = "Le nom doit contenir au moins 2 caractères.";
    }
    if (!isValidEmail(email)) {
      next.email = "Merci d'indiquer une adresse email valide.";
    } else {
      const duplicate = existingUsers.some(
        (u) =>
          u.email.toLowerCase() === email.trim().toLowerCase() &&
          u.id !== editUser?.id
      );
      if (duplicate) next.email = "Cette adresse email est déjà utilisée.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSave({
      id: editUser ? editUser.id : undefined,
      name: name.trim(),
      email: email.trim(),
      role,
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <h2>{editUser ? "Modifier le membre" : "Ajouter un membre"}</h2>
          <button className="modal__close" onClick={onClose} aria-label="Fermer">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="name">Nom complet</label>
            <input
              id="name"
              className={errors.name ? "has-error" : ""}
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
            />
            {errors.name && <div className="field__error">{errors.name}</div>}
          </div>

          <div className="field">
            <label htmlFor="email">Adresse email</label>
            <input
              id="email"
              type="email"
              className={errors.email ? "has-error" : ""}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {errors.email && <div className="field__error">{errors.email}</div>}
          </div>

          <div className="field">
            <label htmlFor="role">Rôle</label>
            <select id="role" value={role} onChange={(e) => setRole(e.target.value)}>
              {ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <div className="modal__actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Annuler
            </button>
            <button type="submit" className="btn btn-primary">
              {editUser ? "Enregistrer" : "Ajouter"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
