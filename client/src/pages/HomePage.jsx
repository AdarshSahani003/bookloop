import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getBooks } from "../api/books";
import BookCard from "../components/BookCard";
import SectionTitle from "../components/SectionTitle";

export default function HomePage() {
  const [featuredBooks, setFeaturedBooks] = useState([]);

  useEffect(() => {
    getBooks("featured=true")
      .then((data) => setFeaturedBooks(data.books.slice(0, 3)))
      .catch(() => setFeaturedBooks([]));
  }, []);

  return (
    <div className="home-page">
      <section className="hero">
        <div>
          <p className="eyebrow">Peer-to-peer reading</p>
          <h1>Borrow books with credits. Earn more by lending your shelf.</h1>
          <p className="hero-copy">
            LendWise connects readers through a trust-first credit system. Post your books, request
            titles from the community, and grow your library without buying every next read.
          </p>
          <div className="hero-actions">
            <Link to="/browse" className="button primary">
              Browse Books
            </Link>
            <Link to="/post-book" className="button secondary">
              Post a Book
            </Link>
          </div>
        </div>
        <div className="hero-panel">
          <div className="stats-grid">
            <div className="stat-card">
              <strong>1 credit</strong>
              <span>Borrow a book</span>
            </div>
            <div className="stat-card">
              <strong>+1 credit</strong>
              <span>Lend to another reader</span>
            </div>
            <div className="stat-card">
              <strong>Admin review</strong>
              <span>Every listing is moderated</span>
            </div>
            <div className="stat-card">
              <strong>Premium ready</strong>
              <span>Subscription hooks included</span>
            </div>
          </div>
        </div>
      </section>

      <section>
        <SectionTitle
          eyebrow="Featured Shelf"
          title="Curated community favorites"
          subtitle="Admin-featured books from the live lending catalog."
        />
        <div className="grid cards-grid">
          {featuredBooks.length ? (
            featuredBooks.map((book) => <BookCard key={book._id} book={book} />)
          ) : (
            <div className="card empty-state">Featured books will appear here after admin review.</div>
          )}
        </div>
      </section>

      <section className="info-strip">
        <div className="card">
          <h3>How credits work</h3>
          <p className="muted">
            Borrowing spends credits. Lending earns them back. Your shelf becomes a small community
            library, and every successful loan keeps the system moving.
          </p>
        </div>
        <div className="card">
          <h3>Premium path</h3>
          <p className="muted">
            This build includes a subscription-ready backend model so you can connect premium
            benefits once payment credentials are added to `.env`.
          </p>
        </div>
      </section>
    </div>
  );
}
