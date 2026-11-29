// ============================================
// ToastContext.jsx
// Lets ANY component show a small popup message:
//   const { showToast } = useToast();
//   showToast("Added to cart!", "success");
// ============================================

import { createContext, useContext, useState, useRef } from "react";

// Step 1: create the context (the empty shared box)
const ToastContext = createContext();

// Step 2: create the Provider component.
// "children" is a special prop: whatever is placed between
// <ToastProvider> and </ToastProvider>.
export function ToastProvider({ children }) {
  // useState: the list of toasts currently on screen.
  // Each toast looks like { id: 1, message: "Hello", type: "success" }
  const [toasts, setToasts] = useState([]);

  // useRef: stores a value that survives re-renders but does NOT
  // cause a re-render when changed (unlike useState).
  // We use it as a counter to give every toast a unique id.
  const nextId = useRef(1);

  // Removes one toast by id.
  // filter keeps every toast EXCEPT the one with this id.
  // "prev" is React's latest version of the array.
  function removeToast(id) {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }

  // Shows a new toast. type can be "success", "error" or "info".
  function showToast(message, type = "success") {
    const id = nextId.current; // read the counter
    nextId.current = id + 1;   // increase it for the next toast

    // Add the new toast to the end of the list.
    // [...prev, newItem] copies the old array and adds one more.
    // We never modify state directly; we always create a new array.
    setToasts((prev) => [...prev, { id, message, type }]);

    // Automatically remove this toast after 3 seconds
    setTimeout(() => removeToast(id), 3000);
  }

  // Everything inside "value" becomes available to consuming components
  return (
    <ToastContext.Provider value={{ toasts, showToast, removeToast }}>
      {children}
    </ToastContext.Provider>
  );
}

// Step 3: a small custom hook so components write
// useToast() instead of useContext(ToastContext).
// eslint-disable-next-line react-refresh/only-export-components -- Keep the context hook beside its provider.
export function useToast() {
  return useContext(ToastContext);
}