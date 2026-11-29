// ============================================
// Favourites.jsx
// Shows every food the user marked with a heart.
// URL: /favourites
// ============================================

import { Link } from "react-router-dom";
import { foodItems } from "../data/foodData";
import { useFavourites } from "../context/FavouritesContext";
import FoodCard from "../components/FoodCard";
import "../styles/Favourites.css";

function Favourites() {
  // favourites is an array of ids, for example [1, 9, 17]
  const { favourites } = useFavourites();

  // Keep only the foods whose id is inside the favourites array.
  // includes() returns true if the array contains the value.
  const favouriteFoods = foodItems.filter((food) =>
    favourites.includes(food.id)
  );

  // ---------- Empty state ----------
  if (favouriteFoods.length === 0) {
    return (
      <div className="fav-page">
        <div className="container">
          <div className="fav-empty">
            <div className="fav-empty-icon">💔</div>
            <h2>No favourites yet</h2>
            <p>Tap the 🤍 on any dish and it will show up here.</p>
            <Link to="/menu" className="btn btn-primary">
              Explore Menu
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fav-page">
      <div className="container">
        <div className="fav-header">
          <h1>
            My <span>Favourites</span>
          </h1>
          <p>
            {favouriteFoods.length}{" "}
            {favouriteFoods.length === 1 ? "dish" : "dishes"} you love
          </p>
        </div>

        {/* food-grid comes from FoodCard.css */}
        <div className="food-grid">
          {favouriteFoods.map((food) => (
            <FoodCard key={food.id} food={food} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Favourites;