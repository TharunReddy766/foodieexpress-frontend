// ============================================
// SearchBar.jsx
// A reusable search box. On submit it opens the Menu page
// with the search text in the URL: /menu?search=pizza
//
// Props:
//   placeholder -> text shown inside the empty input
//   className   -> extra CSS class so each page can style it
// ============================================

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/SearchBar.css";

// Props are received as an object. We "destructure" them and
// give default values in case the parent doesn't pass them.
function SearchBar({ placeholder = "Search for food...", className = "" }) {
  // useState: remembers what the user has typed so far
  const [text, setText] = useState("");

  // useNavigate: gives us a function to change page from code
  const navigate = useNavigate();

  // Runs when the form is submitted (Enter key or button click)
  function handleSubmit(event) {
    // Stop the browser's default behaviour of reloading the page
    event.preventDefault();

    const query = text.trim(); // remove spaces at both ends

    if (query) {
      // encodeURIComponent makes the text safe for a URL
      // ("chicken biryani" becomes "chicken%20biryani")
      navigate(`/menu?search=${encodeURIComponent(query)}`);
    } else {
      navigate("/menu");
    }

    setText(""); // clear the box
  }

  return (
    <form className={`search-bar ${className}`} onSubmit={handleSubmit}>
      {/* Controlled input: its value always comes from state,
          and every keystroke updates the state (onChange). */}
      <input
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder={placeholder}
        aria-label="Search food"
      />
      <button type="submit" aria-label="Search">
        🔍
      </button>
    </form>
  );
}

export default SearchBar;