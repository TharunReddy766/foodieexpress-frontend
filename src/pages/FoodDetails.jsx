// ============================================
// FoodDetails.jsx
// Shows one food item in detail. URL: /food/:id
// ============================================

import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { foodItems } from "../data/foodData";
import { useCart } from "../context/CartContext";
import { useFavourites } from "../context/FavouritesContext";
import FoodCard from "../components/FoodCard";
import "../styles/FoodDetails.css";

// Grey picture shown if the image fails to load (same idea as FoodCard)
const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">
       <rect width="100%" height="100%" fill="#f1f1f4"/>
       <text x="50%" y="50%" font-size="96" text-anchor="middle" dominant-baseline="middle">🍽️</text>
     </svg>`
  );

function FoodDetails() {
  // ---------- Read the id from the URL ----------
  const { id } = useParams();
  const foodId = Number(id); // "9" becomes 9

  const navigate = useNavigate();

  // ---------- Contexts ----------
  const { addToCart } = useCart();
  const { isFavourite, toggleFavourite } = useFavourites();

  // ---------- State: the chosen quantity ----------
  const [quantityState, setQuantityState] = useState({ foodId, quantity: 1 });
  const quantity =
    quantityState.foodId === foodId ? quantityState.quantity : 1;

  // ---------- Effect: reset when a different food is opened ----------
  // Runs when the page first opens AND whenever foodId changes.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [foodId]);

  // ---------- Find the food ----------
  // find() returns the matching object, or undefined if not found
  const food = foodItems.find((item) => item.id === foodId);

  // ---------- Not found: stop early and show a message ----------
  // This "early return" must come AFTER all hooks above.
  // React requires hooks to run in the same order every time,
  // so we never put a hook after a return.
  if (!food) {
    return (
      <div className="page-placeholder">
        <h1>😕 Food Not Found</h1>
        <p>We couldn't find the dish you are looking for.</p>
        <Link to="/menu" className="btn btn-primary">
          Browse Menu
        </Link>
      </div>
    );
  }

  // ---------- Related foods ----------
  // Same category, but not the current food. slice(0, 4) keeps only 4.
  const relatedFoods = foodItems
    .filter((item) => item.category === food.category && item.id !== food.id)
    .slice(0, 4);

  // ---------- Calculated values ----------
  const favourite = isFavourite(food.id);
  const totalPrice = food.price * quantity;

  // Build the star display from the rating, e.g. 4.5 becomes 4 full stars.
  // Math.round(4.5) = 5, so we use Math.floor for whole stars only.
  const fullStars = Math.floor(food.rating);
  const stars = "★".repeat(fullStars) + "☆".repeat(5 - fullStars);

  // ---------- Event handlers ----------
  function updateQuantity(nextQuantity) {
    setQuantityState({ foodId, quantity: nextQuantity });
  }

  function increase() {
    // Limit to 10 per order to keep things sensible
    if (quantity < 10) {
      updateQuantity(quantity + 1);
    }
  }

  function decrease() {
    if (quantity > 1) {
      updateQuantity(quantity - 1);
    }
  }

  function handleAddToCart() {
    addToCart(food, quantity); // our Step 3 function accepts a quantity
    updateQuantity(1);         // reset the selector after adding
  }

  // "Buy Now": add to cart, then go straight to the cart page
  function handleBuyNow() {
    addToCart(food, quantity);
    navigate("/cart");
  }

  function handleImageError(event) {
    event.target.onerror = null;
    event.target.src = FALLBACK_IMAGE;
  }

  return (
    <div className="details-page">
      <div className="container">
        {/* ----- Breadcrumb: shows where we are ----- */}
        <nav className="breadcrumb">
          <Link to="/">Home</Link> / <Link to="/menu">Menu</Link> /{" "}
          <Link to={`/menu?category=${food.category}`}>{food.category}</Link> /{" "}
          <span>{food.name}</span>
        </nav>

        {/* ----- Main two-column section ----- */}
        <div className="details-grid">
          {/* Left: image */}
          <div className="details-image">
            <img src={food.image} alt={food.name} onError={handleImageError} />
            <span className={food.veg ? "diet-tag veg" : "diet-tag non-veg"}>
              {food.veg ? "VEG" : "NON-VEG"}
            </span>
          </div>

          {/* Right: information */}
          <div className="details-info">
            <span className="details-category">{food.category}</span>
            <h1>{food.name}</h1>

            <div className="details-rating">
              <span className="stars">{stars}</span>
              <span>{food.rating} / 5</span>
            </div>

            <p className="details-description">{food.description}</p>

            <div className="details-price">₹{food.price}</div>

            {/* Quantity selector */}
            <div className="quantity-row">
              <span className="quantity-label">Quantity</span>
              <div className="quantity-selector">
                <button onClick={decrease} disabled={quantity === 1} aria-label="Decrease quantity">
                  −
                </button>
                <span>{quantity}</span>
                <button onClick={increase} disabled={quantity === 10} aria-label="Increase quantity">
                  +
                </button>
              </div>
            </div>

            {/* Live total that updates with the quantity */}
            <p className="details-total">
              Total: <strong>₹{totalPrice}</strong>
            </p>

            <div className="details-buttons">
              <button className="btn btn-primary" onClick={handleAddToCart}>
                🛒 Add to Cart
              </button>
              <button className="btn btn-dark" onClick={handleBuyNow}>
                ⚡ Buy Now
              </button>
              <button
                className={favourite ? "details-fav active" : "details-fav"}
                onClick={() => toggleFavourite(food)}
                aria-label={favourite ? "Remove from favourites" : "Add to favourites"}
              >
                {favourite ? "❤️" : "🤍"}
              </button>
            </div>

            {/* Small trust badges */}
            <ul className="details-perks">
              <li>🚚 Delivery in 30 minutes</li>
              <li>🔥 Served hot and fresh</li>
              <li>💰 Free delivery above ₹500</li>
            </ul>
          </div>
        </div>

        {/* ----- Related foods (shown only if there are any) ----- */}
        {relatedFoods.length > 0 && (
          <section className="related-section">
            <h2 className="section-title">
              You May Also <span>Like</span>
            </h2>
            <p className="section-subtitle">More from {food.category}</p>

            <div className="food-grid">
              {relatedFoods.map((item) => (
                <FoodCard key={item.id} food={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default FoodDetails;