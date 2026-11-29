// ============================================
// ReviewCard.jsx
// One customer review.
//
// Props:
//   review -> { id, name, rating, comment }
// ============================================

function ReviewCard({ review }) {
  // "★".repeat(4) gives "★★★★"
  // We fill the remaining stars (out of 5) with empty ones.
  const filledStars = "★".repeat(review.rating);
  const emptyStars = "☆".repeat(5 - review.rating);

  return (
    <div className="review-card">
      <div className="review-stars">
        {filledStars}
        {emptyStars}
      </div>

      <p className="review-comment">"{review.comment}"</p>

      <div className="review-user">
        {/* Avatar: the first letter of the name.
            charAt(0) returns the character at position 0. */}
        <div className="review-avatar">{review.name.charAt(0)}</div>
        <div>
          <h4>{review.name}</h4>
          <span>Verified Customer</span>
        </div>
      </div>
    </div>
  );
}

export default ReviewCard;