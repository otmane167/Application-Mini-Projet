import { useMemo, useState } from "react";
import { FiUserPlus, FiSearch } from "react-icons/fi";
import UserForm from "../components/UserForm";
import UserList from "../components/UserList";
import ConfirmDialog from "../components/ConfirmDialog";

export default function Users({ users, addUser, updateUser, deleteUser, showToast }) {
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("recent");
  const [formOpen, setFormOpen] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
    );

    if (sortBy === "name") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "role") {
      list = [...list].sort((a, b) =>
        (a.role || "Membre").localeCompare(b.role || "Membre")
      );
    } else {
      list = [...list].reverse(); 
    }
    return list;
  }, [users, query, sortBy]);

  const openAddForm = () => {
    setEditUser(null);
    setFormOpen(true);
  };

  const openEditForm = (user) => {
    setEditUser(user);
    setFormOpen(true);
  };

  const handleSave = (payload) => {
    if (payload.id) {
      updateUser(payload);
      showToast(`${payload.name} a été mis à jour.`);
    } else {
      addUser(payload);
      showToast(`${payload.name} a été ajouté au registre.`);
    }
    setFormOpen(false);
    setEditUser(null);
  };

  const confirmDelete = () => {
    deleteUser(pendingDelete.id);
    showToast(`${pendingDelete.name} a été retiré.`, "danger");
    setPendingDelete(null);
  };

  return (
    <div>
      <span className="page-eyebrow">Annuaire</span>
      <div className="page-header">
        <div>
          <h1>Membres de l'équipe</h1>
          <div className="page-header__sub">
            {users.length} membre{users.length === 1 ? "" : "s"} au registre
          </div>
        </div>
        <button className="btn btn-primary" onClick={openAddForm}>
          <FiUserPlus /> Ajouter un membre
        </button>
      </div>

      <div className="directory-toolbar">
        <div className="filter-search">
          <FiSearch />
          <input
            placeholder="Rechercher par nom ou email…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <select
          className="sort-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="recent">Plus récents</option>
          <option value="name">Nom (A–Z)</option>
          <option value="role">Rôle</option>
        </select>
      </div>

      <UserList
        users={filtered}
        allUsers={users}
        hasAnyUsers={users.length > 0}
        onEdit={openEditForm}
        onDelete={(u) => setPendingDelete(u)}
      />

      {formOpen && (
        <UserForm
          editUser={editUser}
          existingUsers={users}
          onSave={handleSave}
          onClose={() => {
            setFormOpen(false);
            setEditUser(null);
          }}
        />
      )}

      {pendingDelete && (
        <ConfirmDialog
          title="Retirer ce membre ?"
          message={`${pendingDelete.name} sera définitivement retiré du registre. Cette action est irréversible.`}
          confirmLabel="Retirer"
          onConfirm={confirmDelete}
          onCancel={() => setPendingDelete(null)}
        />
      )}
    </div>
  );
}
