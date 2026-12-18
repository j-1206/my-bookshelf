'use client';

export default function StarRating({ rating = 0, onChangeRating }) {
  return (
    <div className="rating-group">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          className="star-btn"
          onClick={() => onChangeRating(n)}
        >
          {n <= rating ? "★" : "☆"}
        </button>
      ))}
    </div>
  );
}