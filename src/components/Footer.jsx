// ============================================
// Footer.jsx
// Bottom section shown on every page.
// ============================================

import { Link } from "react-router-dom";
import { categories } from "../data/foodData";
import "../styles/Footer.css";

function Footer() {
  // Get the current year automatically, so the copyright never goes out of date
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        {/* Column 1: brand */}
        <div className="footer-col">
          <h3 className="footer-logo">
            🍔 Foodie<span>Express</span>
          </h3>
          <p>
            Fresh, hot and delicious food delivered to your doorstep in minutes.
            Order your favourites anytime, anywhere.
          </p>
        </div>

        {/* Column 2: quick links */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/menu">Menu</Link></li>
            <li><Link to="/cart">Cart</Link></li>
            <li><Link to="/orders">My Orders</Link></li>
            <li><Link to="/favourites">Favourites</Link></li>
          </ul>
        </div>

        {/* Column 3: categories, created with map() from our data */}
        <div className="footer-col">
          <h4>Categories</h4>
          <ul>
            {categories.map((category) => (
              <li key={category.id}>
                <Link to={`/menu?category=${category.name}`}>
                  {category.icon} {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: contact */}
        <div className="footer-col">
          <h4>Contact Us</h4>
          <ul>
            <li>📍 Hyderabad, Telangana</li>
            <li>📞 +91 98765 43210</li>
            <li>✉️ support@foodieexpress.com</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {year} FoodieExpress. All rights reserved. Made with ❤️ using React.</p>
      </div>
    </footer>
  );
}

export default Footer;