// ============================================
// Cart.jsx
// Shows the items in the cart and the price summary.
// ============================================

import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { FREE_DELIVERY_ABOVE } from "../data/foodData";
import CartItem from "../components/CartItem";
import "../styles/Cart.css";

function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    totalItems,
    subtotal,
    deliveryCharge,
    grandTotal,
  } = useCart();

  const navigate = useNavigate();

  // ---------- Empty cart: show a message and stop ----------
  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="cart-empty">
            <div className="cart-empty-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added any food yet. Let's fix that!</p>
            <Link to="/menu" className="btn btn-primary">
              Browse Menu
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ---------- Free delivery progress ----------
  // How much more the customer must spend to get free delivery
  const amountLeft = FREE_DELIVERY_ABOVE - subtotal;

  // Progress bar width as a percentage (never more than 100)
  const progress = Math.min((subtotal / FREE_DELIVERY_ABOVE) * 100, 100);

  // Ask for confirmation before emptying the whole cart.
  // window.confirm shows a browser popup and returns true or false.
  function handleClearCart() {
    if (window.confirm("Remove all items from your cart?")) {
      clearCart();
    }
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header">
          <h1>
            Your <span>Cart</span>
          </h1>
          <p>
            {totalItems} {totalItems === 1 ? "item" : "items"} in your cart
          </p>
        </div>

        <div className="cart-layout">
          {/* ----- Left: list of items ----- */}
          <div className="cart-list">
            {cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onIncrease={increaseQuantity}
                onDecrease={decreaseQuantity}
                onRemove={removeFromCart}
              />
            ))}

            <button className="cart-clear" onClick={handleClearCart}>
              Clear Cart
            </button>
          </div>

          {/* ----- Right: summary ----- */}
          <aside className="cart-summary">
            <h2>Order Summary</h2>

            {/* Free delivery message (conditional rendering) */}
            {amountLeft > 0 ? (
              <div className="delivery-progress">
                <p>
                  Add <strong>₹{amountLeft}</strong> more for{" "}
                  <strong>FREE delivery</strong> 🚚
                </p>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${progress}%` }}></div>
                </div>
              </div>
            ) : (
              <div className="delivery-progress success">
                <p>🎉 You've unlocked <strong>FREE delivery</strong>!</p>
              </div>
            )}

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <div className="summary-row">
              <span>Delivery charges</span>
              {deliveryCharge === 0 ? (
                <span className="free-text">FREE</span>
              ) : (
                <span>₹{deliveryCharge}</span>
              )}
            </div>

            <div className="summary-row summary-total">
              <span>Total Amount</span>
              <span>₹{grandTotal}</span>
            </div>

            <button
              className="btn btn-primary summary-checkout"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout →
            </button>

            <Link to="/menu" className="summary-continue">
              ← Continue Shopping
            </Link>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default Cart;