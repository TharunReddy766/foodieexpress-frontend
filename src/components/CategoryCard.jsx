// ============================================
// CategoryCard.jsx
// One clickable category tile (e.g. Pizza).
// Clicking it opens the Menu page with that category selected:
//   /menu?category=Pizza
//
// Props:
//   category -> { id, name, icon, image }
// ============================================

import { Link } from "react-router-dom";

function CategoryCard({ category }) {
  return (
    <Link to={`/menu?category=${category.name}`} className="category-card">
      <div className="category-image">
        <img src={category.image} alt={category.name} loading="lazy" />
      </div>
      <h3>
        <span>{category.icon}</span> {category.name}
      </h3>
    </Link>
  );
}

export default CategoryCard;