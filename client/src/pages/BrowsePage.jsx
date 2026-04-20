import { useEffect, useMemo, useState } from "react";
import { getBooks } from "../api/books";
import BookCard from "../components/BookCard";
import SectionTitle from "../components/SectionTitle";

const genres = ["", "Fiction", "Non-Fiction", "Fantasy", "Biography", "Mystery", "Science"];

export default function BrowsePage() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set("q", search);
    if (genre) params.set("genre", genre);

    setLoading(true);
    getBooks(params.toString())
      .then((data) => setBooks(data.books))
      .finally(() => setLoading(false));
  }, [search, genre]);

  const genreCount = useMemo(() => new Set(books.map((book) => book.genre)).size, [books]);

  return (
    <div>
      <SectionTitle
        eyebrow="Browse"
        title="Discover available books"
        subtitle={`Search the live catalog across ${genreCount || 0} genres.`}
      />
      <div className="card filters-card">
        <input
          className="input"
          placeholder="Search by title, author, or genre"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select className="input" value={genre} onChange={(event) => setGenre(event.target.value)}>
          {genres.map((item) => (
            <option key={item || "all"} value={item}>
              {item || "All genres"}
            </option>
          ))}
        </select>
      </div>
      {loading ? <div className="card empty-state">Loading books...</div> : null}
      <div className="grid cards-grid">
        {books.map((book) => (
          <BookCard key={book._id} book={book} />
        ))}
      </div>
      {!loading && !books.length ? (
        <div className="card empty-state">No books matched your current filters.</div>
      ) : null}
    </div>
  );
}
