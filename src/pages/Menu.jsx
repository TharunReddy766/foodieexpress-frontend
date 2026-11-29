// ============================================
// Menu.jsx
// Shows all food items with:
//   - search by name
//   - filter by category
//   - sort by price
// All three values are stored in the URL, for example:
//   /menu?category=Pizza&search=cheese&sort=low
// ============================================

import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { categories, foodItems } from "../data/foodData";
import FoodCard from "../components/FoodCard";
import Loader from "../components/Loader";
import "../styles/Menu.css";

function Menu() {
  // ---------- Read values from the URL ----------
  const [searchParams, setSearchParams] = useSearchParams();

  // "|| 'All'" gives a default when the URL has no value (get returns null)
  const selectedCategory = searchParams.get("category") || "All";
  const searchText = searchParams.get("search") || "";
  const sortOrder = searchParams.get("sort") || "default";

  // ---------- Loading animation ----------
  // useState: true while the spinner should be visible
  const [loading, setLoading] = useState(true);

  // useRef: pointer to the search <input>
  const searchInputRef = useRef(null);

  // useEffect with [] runs ONCE, when the page first appears.
  useEffect(() => {
    // setTimeout runs the function after 600 milliseconds
    const timer = setTimeout(() => {
      setLoading(false);
    }, 600);

    // Cleanup: if the user leaves the page before 600ms,
    // cancel the timer so it doesn't try to update a removed component.
    return () => clearTimeout(timer);
  }, []);

  // A second effect: once loading finishes, the input exists on screen,
  // so we can focus it. (While loading, the input is not rendered yet.)
  useEffect(() => {
    if (!loading && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [loading]);

  // ---------- Helper to update ONE value in the URL ----------
  // We copy the existing params so changing one doesn't erase the others.
  function updateParam(key, value, defaultValue) {
    const newParams = new URLSearchParams(searchParams);

    if (value === defaultValue || value === "") {
      newParams.delete(key); // keep the URL clean
    } else {
      newParams.set(key, value);
    }

    // replace: true = don't add a new browser history entry
    setSearchParams(newParams, { replace: true });
  }

  // Clears all filters at once
  function clearFilters() {
    setSearchParams({}, { replace: true });
  }

  // ---------- Build the list to display ----------
  // Step 1: filter by category and search text together
  const query = searchText.trim().toLowerCase();

  const filteredFoods = foodItems.filter((food) => {
    // Does the category match? ("All" matches everything)
    const matchesCategory =
      selectedCategory === "All" || food.category === selectedCategory;

    // Does the name or category contain the search text?
    // toLowerCase makes the search not case sensitive.
    const matchesSearch =
      food.name.toLowerCase().includes(query) ||
      food.category.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  // Step 2: sort.
  // IMPORTANT: sort() changes the array it is called on, so we first
  // make a copy with [...filteredFoods]. Never sort state or imported data directly.
  const visibleFoods = [...filteredFoods];

  if (sortOrder === "low") {
    // a - b: smaller prices come first
    visibleFoods.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "high") {
    // b - a: bigger prices come first
    visibleFoods.sort((a, b) => b.price - a.price);
  }

  // Is any filter currently applied?
  const hasFilters =
    selectedCategory !== "All" || query !== "" || sortOrder !== "default";

  return (
    <div className="menu-page">
      {/* ----- Page header ----- */}
      <section className="menu-header">
        <div className="container">
          <h1>
            Our <span>Menu</span>
          </h1>
          <p>Pick your favourite from {foodItems.length} freshly made dishes</p>
        </div>
      </section>

      <div className="container menu-content">
        {/* ----- Controls: search + sort ----- */}
        <div className="menu-controls">
          <div className="menu-search">
            <span>🔍</span>
            {/* Controlled input: value comes from the URL,
                and every keystroke updates the URL. */}
            <input
              ref={searchInputRef}
              type="text"
              value={searchText}
              onChange={(event) => updateParam("search", event.target.value, "")}
              placeholder="Search food or category..."
              aria-label="Search food"
            />
            {/* Show the clear (✕) button only when there is text */}
            {searchText && (
              <button
                className="menu-search-clear"
                onClick={() => updateParam("search", "", "")}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          <select
            className="menu-sort"
            value={sortOrder}
            onChange={(event) => updateParam("sort", event.target.value, "default")}
            aria-label="Sort by price"
          >
            <option value="default">Sort by: Recommended</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>

        {/* ----- Category filter buttons ----- */}
        <div className="category-filters">
          {/* The "All" button is written by hand */}
          <button
            className={selectedCategory === "All" ? "filter-btn active" : "filter-btn"}
            onClick={() => updateParam("category", "All", "All")}
          >
            🍽️ All
          </button>

          {/* The rest are created from our categories array */}
          {categories.map((category) => (
            <button
              key={category.id}
              className={
                selectedCategory === category.name ? "filter-btn active" : "filter-btn"
              }
              onClick={() => updateParam("category", category.name, "All")}
            >
              {category.icon} {category.name}
            </button>
          ))}
        </div>

        {/* ----- Results (3 possible states) ----- */}
        {loading ? (
          // State 1: still loading, so show the spinner
          <Loader text="Fetching delicious food..." />
        ) : visibleFoods.length === 0 ? (
          // State 2: finished loading, but nothing matches
          <div className="menu-empty">
            <div className="menu-empty-icon">🍽️</div>
            <h3>No food found</h3>
            <p>We couldn't find anything matching your search or filters.</p>
            <button className="btn btn-primary" onClick={clearFilters}>
              Clear Filters
            </button>
          </div>
        ) : (
          // State 3: show the results
          <>
            <div className="menu-results-bar">
              <p>
                Showing <strong>{visibleFoods.length}</strong>{" "}
                {visibleFoods.length === 1 ? "item" : "items"}
              </p>
              {hasFilters && (
                <button className="clear-link" onClick={clearFilters}>
                  Clear all filters
                </button>
              )}
            </div>

            <div className="food-grid">
              {visibleFoods.map((food) => (
                <FoodCard key={food.id} food={food} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Menu;