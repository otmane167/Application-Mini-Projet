export default function ConfirmDialog({
  title,
  message,
  confirmLabel = "Confirmer",
  onConfirm,
  onCancel,
}) {
  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <div
        className="modal modal--sm"
        onClick={(e) => e.stopPropagation()}
        role="alertdialog"
        aria-modal="true"
      >
        <div className="modal__header">
          <h2>{title}</h2>
        </div>
        <p>{message}</p>
        <div className="modal__actions">
          <button className="btn btn-ghost" onClick={onCancel}>
            Annuler
          </button>
          <button
            className="btn"
            style={{ background: "var(--danger)", color: "#fff" }}
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
