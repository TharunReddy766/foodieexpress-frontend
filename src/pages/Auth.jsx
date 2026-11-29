// ============================================
// Auth.jsx
// Login and Register on one page, switched by tabs.
// ============================================

import { useState, useEffect, useRef } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import "../styles/Auth.css";

// Starting values for the form. Defined outside the component so it is
// created once, and we can reuse it to reset the form.
const EMPTY_FORM = {
  name: "",
  email: "",
  mobile: "",
  password: "",
  confirmPassword: "",
};

function Auth() {
  // ---------- Contexts ----------
  const { isLoggedIn, register, login } = useAuth();
  const { showToast } = useToast();

  // ---------- Router hooks ----------
  const navigate = useNavigate();
  const location = useLocation();

  // Where to go after success. location.state is whatever the previous
  // page passed (Checkout passes { from: "/checkout" }).
  // "?." avoids a crash when state is null, "|| '/'" is the default.
  const redirectTo = location.state?.from || "/";

  // ---------- State ----------
  const [mode, setMode] = useState("login"); // "login" or "register"
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  // A message from the server side of our demo, e.g. "Incorrect password"
  const [formMessage, setFormMessage] = useState("");

  // ---------- useRef: the first input of the form ----------
  const firstInputRef = useRef(null);

  // ---------- useEffect: runs whenever the tab changes ----------
  // Focus the first input whenever the tab changes.
  useEffect(() => {
    if (firstInputRef.current) {
      firstInputRef.current.focus();
    }
  }, [mode]);

  function changeMode(nextMode) {
    if (nextMode === mode) return;

    setMode(nextMode);
    setForm(EMPTY_FORM);
    setErrors({});
    setFormMessage("");
    setShowPassword(false);
  }

  // ---------- Early return (after all hooks) ----------
  // A logged-in user has no reason to see this page.
  if (isLoggedIn) {
    return <Navigate to={redirectTo} replace />;
  }

  // ---------- Typing in an input ----------
  function handleChange(event) {
    const { name, value } = event.target;
    let cleanValue = value;

    // Mobile: digits only, maximum 10
    if (name === "mobile") {
      cleanValue = value.replace(/\D/g, "").slice(0, 10);
    }

    setForm({ ...form, [name]: cleanValue });

    // Clear this field's error and any general message while typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
    if (formMessage) {
      setFormMessage("");
    }
  }

  // ---------- Validation ----------
  function validate() {
    const newErrors = {};

    // Name and mobile are only needed when registering
    if (mode === "register") {
      if (form.name.trim().length < 3) {
        newErrors.name = "Name must be at least 3 characters.";
      }
      if (!/^[6-9]\d{9}$/.test(form.mobile)) {
        newErrors.mobile = "Enter a valid 10-digit mobile number.";
      }
    }

    // Email: something@something.something
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      newErrors.email = "Enter a valid email address.";
    }

    if (mode === "register") {
      if (form.password.length < 6) {
        newErrors.password = "Password must be at least 6 characters.";
      }
      if (form.confirmPassword !== form.password) {
        newErrors.confirmPassword = "Passwords do not match.";
      }
    } else if (form.password === "") {
      // For login we only check that something was typed
      newErrors.password = "Please enter your password.";
    }

    return newErrors;
  }

  // ---------- Submit ----------
  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return; // stop: show the errors
    }

    // Call the right function from AuthContext.
    // Both return { success, message }.
    let result;
    if (mode === "register") {
      result = register(form);
    } else {
      result = login(form.email, form.password);
    }

    if (result.success) {
      // replace: true removes /auth from history, so Back doesn't return here
      navigate(redirectTo, { replace: true });
    } else {
      setFormMessage(result.message);
      showToast(result.message, "error");
    }
  }

  // ---------- Small helper to avoid repeating the password type logic ----------
  const passwordType = showPassword ? "text" : "password";

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* ----- Heading ----- */}
        <div className="auth-heading">
          <div className="auth-logo">🍔</div>
          <h1>
            {mode === "login" ? "Welcome Back!" : "Create Account"}
          </h1>
          <p>
            {mode === "login"
              ? "Login to order your favourite food"
              : "Join FoodieExpress and start ordering"}
          </p>
        </div>

        {/* Show a note if the user was sent here from Checkout */}
        {location.state?.from && (
          <div className="auth-notice">🔒 Please login to continue.</div>
        )}

        {/* ----- Tabs ----- */}
        <div className="auth-tabs">
          <button
            type="button"
            className={mode === "login" ? "auth-tab active" : "auth-tab"}
            onClick={() => changeMode("login")}
          >
            Login
          </button>
          <button
            type="button"
            className={mode === "register" ? "auth-tab active" : "auth-tab"}
            onClick={() => changeMode("register")}
          >
            Register
          </button>
        </div>

        {/* ----- Form ----- */}
        <form onSubmit={handleSubmit} noValidate>
          {/* General error message (wrong password, email already used) */}
          {formMessage && <div className="auth-error-box">{formMessage}</div>}

          {/* Name: register only */}
          {mode === "register" && (
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                ref={firstInputRef}
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className={errors.name ? "input-error" : ""}
              />
              {errors.name && <p className="error-text">{errors.name}</p>}
            </div>
          )}

          {/* Email: both modes.
              In login mode this is the first input, so it gets the ref. */}
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              ref={mode === "login" ? firstInputRef : null}
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className={errors.email ? "input-error" : ""}
            />
            {errors.email && <p className="error-text">{errors.email}</p>}
          </div>

          {/* Mobile: register only */}
          {mode === "register" && (
            <div className="form-group">
              <label htmlFor="mobile">Mobile Number</label>
              <input
                id="mobile"
                name="mobile"
                type="tel"
                value={form.mobile}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                className={errors.mobile ? "input-error" : ""}
              />
              {errors.mobile && <p className="error-text">{errors.mobile}</p>}
            </div>
          )}

          {/* Password: both modes, with a show/hide button */}
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="password-wrapper">
              <input
                id="password"
                name="password"
                type={passwordType}
                value={form.password}
                onChange={handleChange}
                placeholder={mode === "login" ? "Enter your password" : "At least 6 characters"}
                className={errors.password ? "input-error" : ""}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
            {errors.password && <p className="error-text">{errors.password}</p>}
          </div>

          {/* Confirm password: register only */}
          {mode === "register" && (
            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type={passwordType}
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter your password"
                className={errors.confirmPassword ? "input-error" : ""}
              />
              {errors.confirmPassword && (
                <p className="error-text">{errors.confirmPassword}</p>
              )}
            </div>
          )}

          <button type="submit" className="btn btn-primary auth-submit">
            {mode === "login" ? "Login" : "Create Account"}
          </button>
        </form>

        {/* ----- Switch link at the bottom ----- */}
        <p className="auth-switch">
          {mode === "login" ? "New to FoodieExpress? " : "Already have an account? "}
          <button
            type="button"
            onClick={() => changeMode(mode === "login" ? "register" : "login")}
          >
            {mode === "login" ? "Register here" : "Login here"}
          </button>
        </p>
      </div>
    </div>
  );
}

export default Auth;