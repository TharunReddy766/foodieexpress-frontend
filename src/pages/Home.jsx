// ============================================
// Home.jsx
// The landing page. It is built from sections:
//   1. Hero banner (with search)
//   2. Popular categories
//   3. Special offers
//   4. Popular food items
//   5. Customer reviews
// ============================================

import { useRef } from "react";
import { Link } from "react-router-dom";
import { categories, foodItems, offers, reviews } from "../data/foodData";
import { useToast } from "../context/ToastContext";
import SearchBar from "../components/SearchBar";
import CategoryCard from "../components/CategoryCard";
import FoodCard from "../components/FoodCard";
import ReviewCard from "../components/ReviewCard";
import "../styles/Home.css";

function Home() {
  const { showToast } = useToast();

  // useRef: a direct pointer to the "Popular" <section> element.
  // After the page renders, popularRef.current IS that element.
  const popularRef = useRef(null);

  // Scrolls the page down to the Popular section
  function scrollToPopular() {
    // scrollIntoView is a built-in browser method.
    // "smooth" makes the scroll animated.
    popularRef.current.scrollIntoView({ behavior: "smooth" });
  }

  // Copies an offer code to the clipboard and shows a toast
  function copyCode(code) {
    // navigator.clipboard.writeText is the browser's copy function.
    // It returns a Promise, so we use .then() for success
    // and .catch() in case the browser blocks it.
    navigator.clipboard
      .writeText(code)
      .then(() => showToast(`Code ${code} copied!`, "success"))
      .catch(() => showToast(`Your code is ${code}`, "info"));
  }

  // filter() keeps only items where popular is true.
  // We calculate this on each render; it is quick for 20 items.
  const popularFoods = foodItems.filter((item) => item.popular);

  return (
    <div className="home">
      {/* ================= 1. HERO ================= */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <span className="hero-badge">🔥 Fast Delivery in 30 Minutes</span>
            <h1>
              Delicious Food, <br />
              Delivered <span>Fresh</span> to Your Door
            </h1>
            <p>
              Order from your favourite pizzas, burgers, biryanis and more.
              Hot, tasty and always on time.
            </p>

            {/* Reusing our SearchBar with a custom class */}
            <SearchBar
              className="hero-search"
              placeholder="Search pizza, biryani, burgers..."
            />

            <div className="hero-buttons">
              <Link to="/menu" className="btn btn-primary">
                Order Now
              </Link>
              <button className="btn btn-outline hero-outline" onClick={scrollToPopular}>
                Popular Dishes ↓
              </button>
            </div>

            <div className="hero-stats">
              <div>
                <strong>20+</strong>
                <span>Dishes</span>
              </div>
              <div>
                <strong>4.7★</strong>
                <span>Avg Rating</span>
              </div>
              <div>
                <strong>30 min</strong>
                <span>Delivery</span>
              </div>
            </div>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80"
              alt="Delicious food spread"
            />
          </div>
        </div>
      </section>

      {/* ================= 2. CATEGORIES ================= */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">
            Popular <span>Categories</span>
          </h2>
          <p className="section-subtitle">What are you craving today?</p>

          <div className="category-grid">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= 3. SPECIAL OFFERS ================= */}
      <section className="section offers-section">
        <div className="container">
          <h2 className="section-title">
            Special <span>Offers</span>
          </h2>
          <p className="section-subtitle">Grab these deals before they're gone</p>

          <div className="offers-grid">
            {offers.map((offer) => (
              // The color field ("orange" or "dark") becomes a CSS class
              <div key={offer.id} className={`offer-card offer-${offer.color}`}>
                <h3>{offer.title}</h3>
                <p>{offer.description}</p>
                <button className="offer-code" onClick={() => copyCode(offer.code)}>
                  📋 {offer.code}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 4. POPULAR FOOD ================= */}
      {/* ref={popularRef} connects this element to our useRef */}
      <section className="section" ref={popularRef}>
        <div className="container">
          <h2 className="section-title">
            Popular <span>Food Items</span>
          </h2>
          <p className="section-subtitle">Most loved dishes by our customers</p>

          <div className="food-grid">
            {popularFoods.map((food) => (
              <FoodCard key={food.id} food={food} />
            ))}
          </div>

          <div className="center-button">
            <Link to="/menu" className="btn btn-outline">
              View Full Menu →
            </Link>
          </div>
        </div>
      </section>

      {/* ================= 5. REVIEWS ================= */}
      <section className="section reviews-section">
        <div className="container">
          <h2 className="section-title">
            Customer <span>Reviews</span>
          </h2>
          <p className="section-subtitle">What our happy customers say</p>

          <div className="reviews-grid">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;