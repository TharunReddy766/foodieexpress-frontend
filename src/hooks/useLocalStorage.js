// ============================================
// useLocalStorage.js - Custom Hook
// Works exactly like useState, but also saves the value
// in the browser's LocalStorage so it survives page refresh.
//
// Usage:
//   const [cart, setCart] = useLocalStorage("cart", []);
// ============================================

import { useState, useEffect } from "react";

// A custom hook is just a function whose name starts with "use"
// and which calls other hooks inside it.
//   key          -> the name under which data is saved in LocalStorage
//   initialValue -> the value to use if nothing has been saved yet
function useLocalStorage(key, initialValue) {
  // ---------- Hook 1: useState ----------
  // useState remembers a value between renders and re-renders
  // the component when the value changes.
  //
  // We pass a FUNCTION to useState (called "lazy initialisation").
  // React runs it only ONCE, on the first render, so we don't read
  // LocalStorage again on every re-render.
  const [value, setValue] = useState(() => {
    try {
      // Try to read previously saved data. LocalStorage stores only
      // text (strings), so the data comes back as a string.
      const savedItem = localStorage.getItem(key);

      // If something was saved, convert the string back into
      // a real JavaScript array/object using JSON.parse.
      // If nothing was saved (null), use the initial value.
      return savedItem !== null ? JSON.parse(savedItem) : initialValue;
    } catch (error) {
      // If the saved data is corrupted or storage is blocked,
      // don't crash the app. Just fall back to the initial value.
      console.error("Error reading LocalStorage key:", key, error);
      return initialValue;
    }
  });

  // ---------- Hook 2: useEffect ----------
  // useEffect runs code AFTER the component has rendered.
  // The second argument [key, value] is the "dependency array":
  // the effect re-runs only when "key" or "value" changes.
  // So every time our value changes, it is saved automatically.
  useEffect(() => {
    try {
      // Convert the array/object into a string with JSON.stringify,
      // because LocalStorage can only store strings.
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Error saving to LocalStorage key:", key, error);
    }
  }, [key, value]);

  // Return the same pair that useState returns,
  // so using this hook feels identical to using useState.
  return [value, setValue];
}

export default useLocalStorage;