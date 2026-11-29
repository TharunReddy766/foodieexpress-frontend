// ============================================
// Navbar.jsx
// Top navigation bar shown on every page.
// Contains: logo, links, search, login/logout, cart badge
// and a hamburger button for mobile screens.
// ============================================

import { useState, useRef, useEffect } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import SearchBar from "./SearchBar";
import { useFavourites } from "../context/FavouritesContext";
import "../styles/Navbar.css";

function Navbar() {
  // useLocation gives the current URL. It changes when the page changes.
  const location = useLocation();
  const navigate = useNavigate();

  // useState: true = mobile menu is open, false = closed
  const [menuState, setMenuState] = useState({
    pathname: location.pathname,
    open: false,
  });
  const menuOpen =
    menuState.pathname === location.pathname && menuState.open;

  // useRef: points to the <header> DOM element.
  // We use it to check whether a click happened inside or outside.
  const navRef = useRef(null);

  // Data from our contexts
  const { totalItems } = useCart();
  const { favourites } = useFavourites(); 
  const { currentUser, isLoggedIn, logout } = useAuth();

  // ---------- Effect 2: close menu when clicking outside ----------
  useEffect(() => {
    // Only listen while the menu is open
    if (!menuOpen) return;

    function handleClickOutside(event) {
      // navRef.current is the <header>.
      // contains() checks if the clicked element is inside it.
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMenuState({ pathname: location.pathname, open: false });
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    // CLEANUP FUNCTION: React runs this when the effect re-runs or the
    // component is removed. It removes the listener to avoid memory leaks.
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen, location.pathname]);

  // Toggle: if open, close it. If closed, open it.
  function toggleMenu() {
    setMenuState({ pathname: location.pathname, open: !menuOpen });
  }

  function closeMenu() {
    setMenuState({ pathname: location.pathname, open: false });
  }

  function handleLogout() {
    logout();
    closeMenu();
    navigate("/"); // go back to the home page
  }

  // NavLink lets className be a function. React Router gives us
  // { isActive }, which is true when the link matches the current URL.
  function linkClass({ isActive }) {
    return isActive ? "nav-link active" : "nav-link";
  }

  return (
    <header className="navbar" ref={navRef}>
      <div className="container navbar-inner">
        {/* ----- Logo ----- */}
        <Link to="/" className="logo">
          <span className="logo-icon">🍔</span>
          Foodie<span>Express</span>
        </Link>

        {/* ----- Menu: links + search + auth ----- */}
        {/* Conditional class: adds "open" when menuOpen is true */}
        <nav className={menuOpen ? "nav-menu open" : "nav-menu"}>
          <ul className="nav-links">
            <li>
              {/* "end" makes "/" active ONLY on the exact home URL */}
              <NavLink to="/" end className={linkClass}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/menu" className={linkClass}>
                Menu
              </NavLink>
            </li>
            <li>
              <NavLink to="/orders" className={linkClass}>
                My Orders
              </NavLink>
            </li>
          </ul>

          <SearchBar className="nav-search" placeholder="Search food..." />

          {/* Conditional rendering: different UI for logged-in users */}
          {isLoggedIn ? (
            <div className="nav-user">
              <span className="nav-username">
                👤 Hi, {currentUser.name.split(" ")[0]}
              </span>
              <button className="btn btn-outline btn-small" onClick={handleLogout}>
                Logout
              </button>
            </div>
          ) : (
            <Link to="/auth" className="btn btn-primary btn-small">
              Login / Register
            </Link>
          )}
        </nav>

        {/* ----- Right side: cart + hamburger (always visible) ----- */}
        <div className="nav-actions">
            {/* Favourites link with a count badge */}
  <Link to="/favourites" className="cart-link" aria-label="Open favourites">
    ❤️
    {favourites.length > 0 && (
      <span className="cart-badge">{favourites.length}</span>
    )}
  </Link>
          <Link to="/cart" className="cart-link" aria-label="Open cart">
            🛒
            {/* Show the badge only when the cart has items */}
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </Link>

          <button
            className={menuOpen ? "hamburger open" : "hamburger"}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;