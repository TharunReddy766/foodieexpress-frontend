// ============================================
// FoodCard.jsx
// Displays one food item as a card.
//
// Props:
//   food -> an object like { id, name, price, rating, image, veg, ... }
// ============================================

import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useFavourites } from "../context/FavouritesContext";
import "../styles/FoodCard.css";

// A simple grey picture (an SVG written as text) that is shown
// if the real food image fails to load, e.g. when the internet is slow.
const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400">
       <rect width="100%" height="100%" fill="#f1f1f4"/>
       <text x="50%" y="50%" font-size="64" text-anchor="middle" dominant-baseline="middle">🍽️</text>
     </svg>`
  );

function FoodCard({ food }) {
  // useContext (through our custom hooks):
  // we take only the pieces we need from each context.
  const { addToCart } = useCart();
  const { isFavourite, toggleFavourite } = useFavourites();

  // true or false: is this food in the favourites list?
  const favourite = isFavourite(food.id);

  // Runs if the <img> cannot load.
  // event.target is the <img> element itself.
  function handleImageError(event) {
    event.target.onerror = null; // prevent an endless loop if fallback fails
    event.target.src = FALLBACK_IMAGE;
  }

  return (
    <div className="food-card">
      {/* ----- Image area ----- */}
      <div className="food-card-image">
        {/* Clicking the image opens the details page: /food/3 */}
        <Link to={`/food/${food.id}`}>
          <img
            src={food.image}
            alt={food.name}
            loading="lazy"
            onError={handleImageError}
          />
        </Link>

        {/* Veg / Non-veg label (conditional rendering with a ternary) */}
        <span className={food.veg ? "diet-tag veg" : "diet-tag non-veg"}>
          {food.veg ? "VEG" : "NON-VEG"}
        </span>

        {/* Favourite (heart) button */}
        <button
          className={favourite ? "fav-btn active" : "fav-btn"}
          onClick={() => toggleFavourite(food)}
          aria-label={favourite ? "Remove from favourites" : "Add to favourites"}
        >
          {favourite ? "❤️" : "🤍"}
        </button>
      </div>

      {/* ----- Text area ----- */}
      <div className="food-card-body">
        <div className="food-card-top">
          <span className="food-card-category">{food.category}</span>
          <span className="food-card-rating">⭐ {food.rating}</span>
        </div>

        <Link to={`/food/${food.id}`}>
          <h3 className="food-card-name">{food.name}</h3>
        </Link>

        <div className="food-card-bottom">
          <span className="food-card-price">₹{food.price}</span>

          {/* An arrow function is needed so addToCart runs on CLICK,
              not immediately while the card is being drawn. */}
          <button className="add-btn" onClick={() => addToCart(food)}>
            + Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default FoodCard;