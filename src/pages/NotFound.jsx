// ============================================
// NotFound.jsx
// Shown when the URL doesn't match any route (a 404 page).
// ============================================

import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="page-placeholder">
      <h1>😕 404: Page Not Found</h1>
      <p>Sorry, the page you are looking for doesn't exist.</p>
      <Link to="/" className="btn btn-primary">
        Back to Home
      </Link>
    </div>
  );
}

export default NotFound;