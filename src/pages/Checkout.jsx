// ============================================
// Checkout.jsx
// Collects delivery details and payment method,
// then saves the order in LocalStorage.
// ============================================

import { useState, useEffect, useRef } from "react";
import { Link, Navigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import useLocalStorage from "../hooks/useLocalStorage";
import "../styles/Checkout.css";

function Checkout() {
  // ---------- Data from contexts ----------
  const { cart, subtotal, deliveryCharge, grandTotal, clearCart } = useCart();
  const { currentUser, isLoggedIn } = useAuth();
  const { showToast } = useToast();

  // ---------- All orders, saved in LocalStorage ----------
  // Every order of every user is stored in one list.
  // Each order has a userEmail so My Orders can show only the right ones.
  const [orders, setOrders] = useLocalStorage("foodie_orders", []);

  // ---------- State ----------
  // One object holds every form field.
  // "currentUser?.name" uses optional chaining: if currentUser is null,
  // it gives undefined instead of crashing. "|| ''" then gives an empty text.
  const [form, setForm] = useState({
    name: currentUser?.name || "",
    mobile: currentUser?.mobile || "",
    address: "",
    paymentMethod: "COD", // "COD" or "UPI"
    upiId: "",
  });

  // Error messages, for example { mobile: "Enter a valid mobile number" }
  const [errors, setErrors] = useState({});

  // true while we pretend to process the order
  const [placing, setPlacing] = useState(false);

  // Holds the finished order (or null). When it is set, we show the success screen.
  const [placedOrder, setPlacedOrder] = useState(null);

  // ---------- useRef: remember the timer ----------
  // A ref keeps its value between renders without causing a re-render.
  const timerRef = useRef(null);

  // ---------- useEffect: cleanup ----------
  // The function we RETURN runs when the page is closed.
  // It cancels the timer, so nothing happens after the user leaves.
  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  // ---------- Early returns (all hooks are ABOVE this line) ----------

  // 1. Not logged in: send the user to the login page.
  // "replace" removes /checkout from the history so Back doesn't loop.
  if (!isLoggedIn) {
    return <Navigate to="/auth" state={{ from: "/checkout" }} replace />;
  }

  // 2. Order placed: show the success screen.
  // This check must come BEFORE the empty cart check, because
  // placing an order empties the cart.
  if (placedOrder) {
    return (
      <div className="checkout-page">
        <div className="container">
          <div className="order-success">
            <div className="order-success-icon">🎉</div>
            <h2>Order Placed Successfully!</h2>
            <p>Thank you, {placedOrder.customer.name}. Your food is being prepared.</p>

            <div className="order-success-box">
              <div>
                <span>Order ID</span>
                <strong>{placedOrder.id}</strong>
              </div>
              <div>
                <span>Total Paid</span>
                <strong>₹{placedOrder.total}</strong>
              </div>
              <div>
                <span>Payment</span>
                <strong>{placedOrder.paymentLabel}</strong>
              </div>
            </div>

            <div className="order-success-buttons">
              <Link to="/orders" className="btn btn-primary">
                View My Orders
              </Link>
              <Link to="/menu" className="btn btn-outline">
                Order More
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3. Empty cart: nothing to check out.
  if (cart.length === 0) {
    return (
      <div className="checkout-page">
        <div className="container">
          <div className="order-success">
            <div className="order-success-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Add some food before checking out.</p>
            <Link to="/menu" className="btn btn-primary">
              Browse Menu
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ---------- Handle typing in any input ----------
  // event.target is the input being used.
  // Its "name" attribute tells us WHICH field to update.
  function handleChange(event) {
    const { name, value } = event.target;
    let cleanValue = value;

    // For the mobile field: remove anything that is not a digit
    // (\D means "non-digit") and keep at most 10 characters.
    if (name === "mobile") {
      cleanValue = value.replace(/\D/g, "").slice(0, 10);
    }

    // [name]: cleanValue is a "computed key": the key is the VALUE of "name".
    // So if name is "address", this updates form.address.
    setForm({ ...form, [name]: cleanValue });

    // Remove this field's error as soon as the user starts fixing it
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  }

  // ---------- Validation ----------
  // Returns an object with one message per invalid field.
  function validate() {
    const newErrors = {};

    if (form.name.trim().length < 3) {
      newErrors.name = "Please enter your full name (at least 3 characters).";
    }

    // Indian mobile numbers: 10 digits starting with 6, 7, 8 or 9.
    // /^[6-9]\d{9}$/ is a "regular expression" (a text pattern).
    if (!/^[6-9]\d{9}$/.test(form.mobile)) {
      newErrors.mobile = "Enter a valid 10-digit mobile number.";
    }

    if (form.address.trim().length < 10) {
      newErrors.address = "Please enter a complete delivery address (at least 10 characters).";
    }

    // The UPI ID is checked only when UPI is selected. Example: name@upi
    if (form.paymentMethod === "UPI" && !/^[\w.-]{2,}@[a-zA-Z]{2,}$/.test(form.upiId.trim())) {
      newErrors.upiId = "Enter a valid UPI ID, for example name@upi.";
    }

    return newErrors;
  }

  // ---------- Place the order ----------
  function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading

    if (placing) return; // ignore double clicks

    const newErrors = validate();
    setErrors(newErrors);

    // Object.keys gives the list of error fields. If any exist, stop.
    if (Object.keys(newErrors).length > 0) {
      showToast("Please fix the highlighted fields", "error");
      return;
    }

    setPlacing(true);

    // Wait 1.5 seconds to imitate a real payment, then save the order.
    timerRef.current = setTimeout(() => {
      const newOrder = {
        id: "FE" + Date.now(), // unique id such as FE1735000000000
        date: new Date().toISOString(), // date and time as text
        userEmail: currentUser.email,
        items: cart, // copy of the cart items at this moment
        subtotal: subtotal,
        deliveryCharge: deliveryCharge,
        total: grandTotal,
        customer: {
          name: form.name.trim(),
          mobile: form.mobile,
          address: form.address.trim(),
        },
        paymentMethod: form.paymentMethod,
        paymentLabel:
          form.paymentMethod === "COD"
            ? "Cash on Delivery"
            : `UPI (${form.upiId.trim()})`,
        status: "Placed", // demo status, My Orders will show it
      };

      // Put the newest order first, followed by the old ones
      setOrders([newOrder, ...orders]);

      clearCart(); // empty the cart
      setPlacedOrder(newOrder); // switches to the success screen
      setPlacing(false);
      showToast("Order placed successfully! 🎉", "success");
    }, 1500);
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <div className="checkout-header">
          <h1>
            <span>Checkout</span>
          </h1>
          <p>Just a few details and your food is on its way</p>
        </div>

        {/* noValidate turns off the browser's own popups,
            so we can show our own error messages */}
        <form className="checkout-layout" onSubmit={handleSubmit} noValidate>
          {/* ================= LEFT: form ================= */}
          <div className="checkout-form">
            {/* ----- Delivery details ----- */}
            <div className="checkout-card">
              <h2>📍 Delivery Details</h2>

              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className={errors.name ? "input-error" : ""}
                />
                {/* Show the message only if this field has an error */}
                {errors.name && <p className="error-text">{errors.name}</p>}
              </div>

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

              <div className="form-group">
                <label htmlFor="address">Delivery Address</label>
                <textarea
                  id="address"
                  name="address"
                  rows="4"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="House number, street, area, city, pincode"
                  className={errors.address ? "input-error" : ""}
                ></textarea>
                {errors.address && <p className="error-text">{errors.address}</p>}
              </div>
            </div>

            {/* ----- Payment options ----- */}
            <div className="checkout-card">
              <h2>💳 Payment Method</h2>

              {/* Each option is a <label> wrapping a radio button.
                  "checked" is controlled by our state. */}
              <label
                className={
                  form.paymentMethod === "COD" ? "payment-option selected" : "payment-option"
                }
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="COD"
                  checked={form.paymentMethod === "COD"}
                  onChange={handleChange}
                />
                <div>
                  <strong>💵 Cash on Delivery</strong>
                  <span>Pay in cash when your food arrives</span>
                </div>
              </label>

              <label
                className={
                  form.paymentMethod === "UPI" ? "payment-option selected" : "payment-option"
                }
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="UPI"
                  checked={form.paymentMethod === "UPI"}
                  onChange={handleChange}
                />
                <div>
                  <strong>📱 UPI (Demo)</strong>
                  <span>No real payment is made on this demo site</span>
                </div>
              </label>

              {/* Conditional rendering: the UPI box appears only for UPI */}
              {form.paymentMethod === "UPI" && (
                <div className="form-group upi-box">
                  <label htmlFor="upiId">UPI ID</label>
                  <input
                    id="upiId"
                    name="upiId"
                    type="text"
                    value={form.upiId}
                    onChange={handleChange}
                    placeholder="yourname@upi"
                    className={errors.upiId ? "input-error" : ""}
                  />
                  {errors.upiId && <p className="error-text">{errors.upiId}</p>}
                </div>
              )}
            </div>
          </div>

          {/* ================= RIGHT: order summary ================= */}
          <aside className="checkout-summary">
            <h2>Your Order</h2>

            <div className="checkout-items">
              {/* List rendering: one short row per cart item */}
              {cart.map((item) => (
                <div key={item.id} className="checkout-item">
                  <img src={item.image} alt={item.name} />
                  <div>
                    <h4>{item.name}</h4>
                    <span>
                      ₹{item.price} × {item.quantity}
                    </span>
                  </div>
                  <strong>₹{item.price * item.quantity}</strong>
                </div>
              ))}
            </div>

            {/* These classes come from Cart.css, which is already loaded */}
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

            {/* disabled stops clicks while the order is being placed */}
            <button
              type="submit"
              className="btn btn-primary place-order-btn"
              disabled={placing}
            >
              {placing ? "Placing order..." : `Place Order • ₹${grandTotal}`}
            </button>

            <Link to="/cart" className="summary-continue">
              ← Back to Cart
            </Link>
          </aside>
        </form>
      </div>
    </div>
  );
}

export default Checkout;