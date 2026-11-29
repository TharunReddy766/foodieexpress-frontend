// ============================================
// AuthContext.jsx
// Handles register, login and logout (demo, using LocalStorage).
// ============================================

import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { useToast } from "./ToastContext";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // All registered users: [{ name, email, mobile, password }, ...]
  const [users, setUsers] = useLocalStorage("foodie_users", []);

  // The logged-in user, or null if nobody is logged in.
  // We do NOT store the password here.
  const [currentUser, setCurrentUser] = useLocalStorage(
    "foodie_currentUser",
    null
  );

  const { showToast } = useToast();

  // ---------- REGISTER ----------
  // Returns { success: true/false, message: "..." }
  // so the Auth page can decide what to show.
  function register({ name, email, mobile, password }) {
    // Emails are not case sensitive, so compare in lowercase
    const cleanEmail = email.trim().toLowerCase();

    // some() returns true if ANY item matches the condition
    const alreadyExists = users.some((user) => user.email === cleanEmail);

    if (alreadyExists) {
      return { success: false, message: "This email is already registered." };
    }

    const newUser = {
      name: name.trim(),
      email: cleanEmail,
      mobile: mobile.trim(),
      password: password,
    };

    // Save the new user in the users list
    setUsers([...users, newUser]);

    // Log the user in straight away (without the password)
    setCurrentUser({
      name: newUser.name,
      email: newUser.email,
      mobile: newUser.mobile,
    });

    showToast(`Welcome to FoodieExpress, ${newUser.name}! 🎉`, "success");
    return { success: true, message: "Registration successful." };
  }

  // ---------- LOGIN ----------
  function login(email, password) {
    const cleanEmail = email.trim().toLowerCase();

    // find() returns the user whose email AND password both match
    const foundUser = users.find(
      (user) => user.email === cleanEmail && user.password === password
    );

    if (!foundUser) {
      return { success: false, message: "Incorrect email or password." };
    }

    setCurrentUser({
      name: foundUser.name,
      email: foundUser.email,
      mobile: foundUser.mobile,
    });

    showToast(`Welcome back, ${foundUser.name}! 👋`, "success");
    return { success: true, message: "Login successful." };
  }

  // ---------- LOGOUT ----------
  function logout() {
    setCurrentUser(null);
    showToast("You have been logged out", "info");
  }

  // !! converts a value to true/false:
  // a user object becomes true, null becomes false.
  const isLoggedIn = !!currentUser;

  return (
    <AuthContext.Provider
      value={{ currentUser, isLoggedIn, register, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components -- Keep the context hook beside its provider.
export function useAuth() {
  return useContext(AuthContext);
}