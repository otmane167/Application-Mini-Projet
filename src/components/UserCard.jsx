import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { colorFromName, initials, formatEntryId } from "../utils";

export default function UserCard({ user, index, onEdit, onDelete }) {
  return (
    <div className="user-card">
      <div className="user-card__top">
        <div className="avatar" style={{ background: colorFromName(user.name) }}>
          {initials(user.name)}
        </div>
        <div>
          <div className="user-card__id">{formatEntryId(index)}</div>
          <div className="user-card__name">{user.name}</div>
        </div>
      </div>

      <div className="user-card__email">{user.email}</div>

      <span className="user-card__role">{user.role || "Membre"}</span>

      <div className="user-card__actions">
        <button className="btn btn-ghost btn-sm" onClick={() => onEdit(user)}>
          <FiEdit2 /> Modifier
        </button>
        <button
          className="btn btn-danger-ghost btn-sm"
          onClick={() => onDelete(user)}
        >
          <FiTrash2 /> Retirer
        </button>
      </div>
    </div>
  );
}
