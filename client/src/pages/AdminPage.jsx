import { useEffect, useState } from "react";
import {
  adjustCredits,
  getAdminDashboard,
  reviewBook,
  toggleFeatured,
  toggleSuspended
} from "../api/admin";

const tabs = ["Pending Books", "All Books", "Users"];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("Pending Books");
  const [dashboard, setDashboard] = useState({
    pendingBooks: [],
    allBooks: [],
    users: [],
    profiles: [],
    subscriptions: []
  });

  function loadDashboard() {
    getAdminDashboard().then(setDashboard);
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  async function handleReview(id, status) {
    await reviewBook(id, status);
    loadDashboard();
  }

  async function handleFeatured(id) {
    await toggleFeatured(id);
    loadDashboard();
  }

  async function handleSuspend(userId) {
    await toggleSuspended(userId);
    loadDashboard();
  }

  async function handleAdjustCredits(userId, amount) {
    await adjustCredits(userId, amount, "Admin credit adjustment");
    loadDashboard();
  }

  return (
    <div>
      <div className="shelf-header">
        <div>
          <h1>Admin Panel</h1>
          <p className="muted">Review books, manage users, and moderate platform activity.</p>
        </div>
      </div>

      <div className="stats-grid dashboard-grid">
        <div className="stat-card">
          <strong>{dashboard.pendingBooks.length}</strong>
          <span>Pending Review</span>
        </div>
        <div className="stat-card">
          <strong>{dashboard.allBooks.length}</strong>
          <span>Total Books</span>
        </div>
        <div className="stat-card">
          <strong>{dashboard.users.length}</strong>
          <span>Total Users</span>
        </div>
        <div className="stat-card">
          <strong>{dashboard.allBooks.filter((book) => book.isFeatured).length}</strong>
          <span>Featured Books</span>
        </div>
      </div>

      <div className="tab-bar">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            className={`tab-button ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "Pending Books" ? (
        <div className="stack">
          {dashboard.pendingBooks.map((book) => (
            <div key={book._id} className="card request-card">
              <div>
                <h3>{book.title}</h3>
                <p className="muted">
                  by {book.author} • {book.genre}
                </p>
                <p className="muted">
                  Owner: {book.owner?.fullName} ({book.owner?.email})
                </p>
              </div>
              <div className="inline-actions">
                <button className="button primary" type="button" onClick={() => handleReview(book._id, "available")}>
                  Approve
                </button>
                <button className="button secondary" type="button" onClick={() => handleReview(book._id, "rejected")}>
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {activeTab === "All Books" ? (
        <div className="stack">
          {dashboard.allBooks.map((book) => (
            <div key={book._id} className="card request-card">
              <div>
                <h3>{book.title}</h3>
                <p className="muted">
                  {book.author} • {book.reviewStatus.replace("_", " ")}
                </p>
              </div>
              <div className="inline-actions">
                <button className="button secondary" type="button" onClick={() => handleFeatured(book._id)}>
                  {book.isFeatured ? "Unfeature" : "Feature"}
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {activeTab === "Users" ? (
        <div className="stack">
          {dashboard.users.map((user) => {
            const profile = dashboard.profiles.find((item) => item.user?._id === user._id);
            return (
              <div key={user._id} className="card request-card">
                <div>
                  <h3>{user.fullName}</h3>
                  <p className="muted">
                    {user.email} • {user.role}
                  </p>
                  <p className="muted">Credits: {profile?.credits ?? 0}</p>
                </div>
                <div className="inline-actions">
                  <button className="button secondary" type="button" onClick={() => handleAdjustCredits(user._id, -1)}>
                    -1 Credit
                  </button>
                  <button className="button primary" type="button" onClick={() => handleAdjustCredits(user._id, 1)}>
                    +1 Credit
                  </button>
                  <button className="button ghost" type="button" onClick={() => handleSuspend(user._id)}>
                    {profile?.isSuspended ? "Unsuspend" : "Suspend"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
