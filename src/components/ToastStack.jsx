import { FiCheckCircle, FiAlertCircle } from "react-icons/fi";

export default function ToastStack({ toasts }) {
  if (toasts.length === 0) return null;

  return (
    <div className="toast-stack">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={"toast" + (t.type === "danger" ? " toast--danger" : "")}
        >
          {t.type === "danger" ? <FiAlertCircle /> : <FiCheckCircle />}
          {t.message}
        </div>
      ))}
    </div>
  );
}
