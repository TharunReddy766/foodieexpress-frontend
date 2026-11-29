// ============================================
// CartItem.jsx
// One row in the shopping cart.
//
// Props:
//   item       -> { id, name, price, image, category, quantity }
//   onIncrease -> function called with the item id when + is clicked
//   onDecrease -> function called with the item id when - is clicked
//   onRemove   -> function called with the item id when Remove is clicked
// ============================================

import { Link } from "react-router-dom";

// Grey picture shown if the image fails to load
const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">
       <rect width="100%" height="100%" fill="#f1f1f4"/>
       <text x="50%" y="50%" font-size="64" text-anchor="middle" dominant-baseline="middle">🍽️</text>
     </svg>`
  );

function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  function handleImageError(event) {
    event.target.onerror = null;
    event.target.src = FALLBACK_IMAGE;
  }

  // Price of this row = unit price x quantity
  const lineTotal = item.price * item.quantity;

  return (
    <div className="cart-item">
      <Link to={`/food/${item.id}`} className="cart-item-image">
        <img src={item.image} alt={item.name} onError={handleImageError} />
      </Link>

      <div className="cart-item-info">
        <span className="cart-item-category">{item.category}</span>
        <Link to={`/food/${item.id}`}>
          <h3>{item.name}</h3>
        </Link>
        <p className="cart-item-price">₹{item.price} each</p>
      </div>

      {/* Quantity buttons. Each calls the function the parent gave us. */}
      <div className="cart-item-quantity">
        <button
          onClick={() => onDecrease(item.id)}
          disabled={item.quantity === 1}
          aria-label="Decrease quantity"
        >
          −
        </button>
        <span>{item.quantity}</span>
        <button onClick={() => onIncrease(item.id)} aria-label="Increase quantity">
          +
        </button>
      </div>

      <div className="cart-item-total">₹{lineTotal}</div>

      <button
        className="cart-item-remove"
        onClick={() => onRemove(item.id)}
        aria-label={`Remove ${item.name}`}
      >
        🗑️
      </button>
    </div>
  );
}

export default CartItem;
