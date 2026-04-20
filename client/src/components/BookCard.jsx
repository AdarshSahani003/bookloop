import { Link } from "react-router-dom";

export default function BookCard({ book }) {
  return (
    <article className="card book-card">
      <img
        src={book.photos?.[0] || "https://placehold.co/400x520?text=Book"}
        alt={book.title}
        className="book-cover"
      />
      <div className="book-meta">
        <div className="pill-row">
          <span className={`pill ${book.reviewStatus}`}>{book.reviewStatus.replace("_", " ")}</span>
          {book.isFeatured ? <span className="pill featured">Featured</span> : null}
        </div>
        <h3>{book.title}</h3>
        <p className="muted">
          by {book.author} • {book.genre}
        </p>
        <p className="muted clamp-2">{book.description}</p>
        <Link to={`/book/${book._id}`} className="button secondary">
          View Details
        </Link>
      </div>
    </article>
  );
}
