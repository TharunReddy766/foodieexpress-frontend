// ============================================
// Toast.jsx
// Draws all active toast messages in the top-right corner.
// We place it ONCE in App.jsx.
// ============================================

import { useToast } from "../context/ToastContext";
import "../styles/Toast.css";

function Toast() {
  // useContext (through our useToast hook) gives us the toast list
  const { toasts, removeToast } = useToast();

  // Icon for each toast type (an object used like a lookup table)
  const icons = { success: "✅", error: "❌", info: "ℹ️" };

  return (
    <div className="toast-container">
      {/* List rendering: one <div> for every toast.
          "key" helps React track each item in the list. */}
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast-${toast.type}`}>
          <span className="toast-icon">{icons[toast.type]}</span>
          <p className="toast-message">{toast.message}</p>
          <button
            className="toast-close"
            onClick={() => removeToast(toast.id)}
            aria-label="Close notification"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}

export default Toast;