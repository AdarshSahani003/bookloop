import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { createBorrowRequest } from "../api/borrowRequests";
import { getBook } from "../api/books";
import { useAuth } from "../context/AuthContext";

export default function BookDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [book, setBook] = useState(null);
  const [activeRequest, setActiveRequest] = useState(null);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    getBook(id).then((data) => {
      setBook(data.book);
      setActiveRequest(data.activeRequest);
    });
  }, [id]);

  async function handleBorrow() {
    try {
      const response = await createBorrowRequest({ bookId: id, message });
      setActiveRequest(response.borrowRequest);
      setStatus("Borrow request sent.");
    } catch (error) {
      setStatus(error.message);
    }
  }

  if (!book) return <div className="card empty-state">Loading book...</div>;

  const canBorrow =
    user &&
    user.id !== book.owner?._id &&
    book.reviewStatus === "available" &&
    !activeRequest &&
    !user.profile?.isSuspended;

  return (
    <div className="book-detail">
      <div className="book-gallery card">
        <img src={book.photos?.[0] || "https://placehold.co/500x700?text=Book"} alt={book.title} />
      </div>
      <div className="card detail-panel">
        <div className="pill-row">
          <span className={`pill ${book.reviewStatus}`}>{book.reviewStatus.replace("_", " ")}</span>
          {book.isFeatured ? <span className="pill featured">Featured</span> : null}
        </div>
        <h1>{book.title}</h1>
        <p className="muted">
          by {book.author} • {book.genre}
        </p>
        <p>{book.description}</p>
        <div className="detail-list">
          <p>
            <strong>Owner:</strong> {book.owner?.fullName} ({book.owner?.email})
          </p>
          <p>
            <strong>Condition:</strong> {book.condition}
          </p>
        </div>
        {activeRequest ? <p className="success-text">You already have an active request for this book.</p> : null}
        {canBorrow ? (
          <div className="borrow-box">
            <textarea
              className="input textarea"
              placeholder="Optional message to the lender"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />
            <button type="button" className="button primary" onClick={handleBorrow}>
              Request to Borrow
            </button>
          </div>
        ) : null}
        {status ? <p className={status.includes("sent") ? "success-text" : "error-text"}>{status}</p> : null}
      </div>
    </div>
  );
}
