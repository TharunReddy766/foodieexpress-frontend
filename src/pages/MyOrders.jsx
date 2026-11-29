// ============================================
// MyOrders.jsx
// Shows the previous orders of the logged-in user.
// ============================================

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import useLocalStorage from "../hooks/useLocalStorage";
import "../styles/MyOrders.css";

// The demo status steps, in order.
const STATUS_STEPS = ["Placed", "Preparing", "Out for Delivery", "Delivered"];

// Works out the status from how old the order is.
// "now" and "orderDate" are times in milliseconds.
function getStatus(orderDate, now) {
  const minutes = (now - orderDate) / 60000; // 60000 ms = 1 minute

  if (minutes < 1) return "Placed";
  if (minutes < 2) return "Preparing";
  if (minutes < 3) return "Out for Delivery";
  return "Delivered";
}

// Turns the saved date text into something readable
function formatDate(isoText) {
  return new Date(isoText).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function MyOrders() {
  const { currentUser, isLoggedIn } = useAuth();

  // Read all orders. We only read here, so we ignore the setter.
  const [orders] = useLocalStorage("foodie_orders", []);

  // Id of the order whose details are open (null = all closed)
  const [openOrderId, setOpenOrderId] = useState(null);

  // The current time, refreshed every 10 seconds.
  // Changing this state re-renders the page, so statuses update.
  const [now, setNow] = useState(null);

  // ---------- useEffect: a repeating timer ----------
  useEffect(() => {
    const initialUpdate = setTimeout(() => {
      setNow(Date.now());
    }, 0);
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 10000);

    // Cleanup: stop the timer when the user leaves the page
    return () => {
      clearTimeout(initialUpdate);
      clearInterval(interval);
    };
  }, []);

  // ---------- Not logged in ----------
  if (!isLoggedIn) {
    return (
      <div className="orders-page">
        <div className="container">
          <div className="orders-empty">
            <div className="orders-empty-icon">🔒</div>
            <h2>Please login to see your orders</h2>
            <p>Your order history is saved to your account.</p>
            <Link
              to="/auth"
              state={{ from: "/orders" }}
              className="btn btn-primary"
            >
              Login / Register
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Keep only this user's orders (newest are already first)
  const myOrders = orders.filter(
    (order) => order.userEmail === currentUser.email
  );

  // ---------- No orders yet ----------
  if (myOrders.length === 0) {
    return (
      <div className="orders-page">
        <div className="container">
          <div className="orders-empty">
            <div className="orders-empty-icon">📦</div>
            <h2>No orders yet</h2>
            <p>When you place an order, it will appear here.</p>
            <Link to="/menu" className="btn btn-primary">
              Order Now
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Open the clicked order, or close it if it is already open
  function toggleOrder(id) {
    setOpenOrderId(openOrderId === id ? null : id);
  }

  return (
    <div className="orders-page">
      <div className="container">
        <div className="orders-header">
          <h1>
            My <span>Orders</span>
          </h1>
          <p>
            {myOrders.length} {myOrders.length === 1 ? "order" : "orders"} placed
          </p>
        </div>

        <div className="orders-list">
          {myOrders.map((order) => {
            const status =
              now === null
                ? STATUS_STEPS[0]
                : getStatus(new Date(order.date).getTime(), now);
            const isOpen = openOrderId === order.id;
            // Position of the status in the steps list (0 to 3)
            const stepIndex = STATUS_STEPS.indexOf(status);

            // Total number of food pieces in this order
            const itemCount = order.items.reduce(
              (sum, item) => sum + item.quantity,
              0
            );

            return (
              <div key={order.id} className="order-card">
                {/* ----- Header: always visible, click to expand ----- */}
                <button
                  className="order-summary"
                  onClick={() => toggleOrder(order.id)}
                  aria-expanded={isOpen}
                >
                  <div className="order-summary-main">
                    <h3>Order #{order.id}</h3>
                    <span className="order-date">{formatDate(order.date)}</span>
                  </div>

                  <div className="order-summary-side">
                    <span
                      className={`status-badge status-${status
                        .toLowerCase()
                        .replace(/ /g, "-")}`}
                    >
                      {status}
                    </span>
                    <strong>₹{order.total}</strong>
                    <span className={isOpen ? "order-arrow open" : "order-arrow"}>
                      ▼
                    </span>
                  </div>
                </button>

                {/* ----- Details: only when open ----- */}
                {isOpen && (
                  <div className="order-details">
                    {/* Progress tracker */}
                    <div className="status-tracker">
                      {STATUS_STEPS.map((step, index) => (
                        <div
                          key={step}
                          className={
                            index <= stepIndex ? "tracker-step done" : "tracker-step"
                          }
                        >
                          <div className="tracker-dot">
                            {index <= stepIndex ? "✓" : index + 1}
                          </div>
                          <span>{step}</span>
                        </div>
                      ))}
                    </div>

                    {/* Items */}
                    <h4>Items ({itemCount})</h4>
                    <div className="order-items">
                      {order.items.map((item) => (
                        <div key={item.id} className="order-item">
                          <img src={item.image} alt={item.name} />
                          <div>
                            <h5>{item.name}</h5>
                            <span>
                              ₹{item.price} × {item.quantity}
                            </span>
                          </div>
                          <strong>₹{item.price * item.quantity}</strong>
                        </div>
                      ))}
                    </div>

                    {/* Price breakdown */}
                    <div className="order-totals">
                      <div>
                        <span>Subtotal</span>
                        <span>₹{order.subtotal}</span>
                      </div>
                      <div>
                        <span>Delivery</span>
                        <span>
                          {order.deliveryCharge === 0
                            ? "FREE"
                            : `₹${order.deliveryCharge}`}
                        </span>
                      </div>
                      <div className="order-grand">
                        <span>Total</span>
                        <span>₹{order.total}</span>
                      </div>
                    </div>

                    {/* Delivery and payment information */}
                    <div className="order-info-grid">
                      <div>
                        <h4>📍 Delivered To</h4>
                        <p>{order.customer.name}</p>
                        <p>📞 {order.customer.mobile}</p>
                        <p>{order.customer.address}</p>
                      </div>
                      <div>
                        <h4>💳 Payment</h4>
                        <p>{order.paymentLabel}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default MyOrders;