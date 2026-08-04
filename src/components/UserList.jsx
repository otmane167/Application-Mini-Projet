import UserCard from "./UserCard";

export default function UserList({ users, allUsers, onEdit, onDelete, hasAnyUsers }) {
  if (users.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state__glyph">§</div>
        <h3>{hasAnyUsers ? "Aucun résultat" : "Le registre est vide"}</h3>
        <p>
          {hasAnyUsers
            ? "Aucun membre ne correspond à cette recherche. Essayez un autre nom ou email."
            : "Ajoutez votre premier membre pour commencer à remplir l'annuaire."}
        </p>
      </div>
    );
  }

  return (
    <div className="directory-grid">
      {users.map((user) => (
        <UserCard
          key={user.id}
          user={user}
          index={allUsers.findIndex((u) => u.id === user.id)}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
