import { useEffect, useState } from "react";
import { getTransactions } from "../api/credits";
import { getMyShelf } from "../api/books";
import { respondToBorrowRequest } from "../api/borrowRequests";

const tabs = ["My Books", "Borrowed", "Requests", "Transactions"];

export default function MyShelfPage() {
  const [activeTab, setActiveTab] = useState("My Books");
  const [shelf, setShelf] = useState({
    ownedBooks: [],
    borrowedBooks: [],
    incomingRequests: [],
    profile: null
  });
  const [transactions, setTransactions] = useState([]);

  function loadData() {
    getMyShelf().then(setShelf);
    getTransactions().then((data) => setTransactions(data.transactions));
  }

  useEffect(() => {
    loadData();
  }, []);

  async function updateRequest(id, status) {
    await respondToBorrowRequest(id, { status });
    loadData();
  }

  return (
    <div>
      <div className="shelf-header">
        <div>
          <h1>My Shelf</h1>
          <p className="muted">Track your books, requests, and credit balance in one place.</p>
        </div>
        <div className="credit-badge">{shelf.profile?.credits ?? 0} credits</div>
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

      {activeTab === "My Books" ? (
        <div className="grid cards-grid">
          {shelf.ownedBooks.map((book) => (
            <div key={book._id} className="card compact-card">
              <h3>{book.title}</h3>
              <p className="muted">{book.author}</p>
              <span className={`pill ${book.reviewStatus}`}>{book.reviewStatus.replace("_", " ")}</span>
            </div>
          ))}
        </div>
      ) : null}

      {activeTab === "Borrowed" ? (
        <div className="stack">
          {shelf.borrowedBooks.map((request) => (
            <div key={request._id} className="card compact-card">
              <h3>{request.book?.title}</h3>
              <p className="muted">Status: {request.status}</p>
            </div>
          ))}
        </div>
      ) : null}

      {activeTab === "Requests" ? (
        <div className="stack">
          {shelf.incomingRequests.map((request) => (
            <div key={request._id} className="card request-card">
              <div>
                <h3>{request.book?.title}</h3>
                <p className="muted">
                  requested by {request.borrower?.fullName} • {request.status}
                </p>
                {request.message ? <p className="muted">"{request.message}"</p> : null}
              </div>
              <div className="inline-actions">
                {request.status === "pending" ? (
                  <>
                    <button className="button primary" type="button" onClick={() => updateRequest(request._id, "accepted")}>
                      Accept
                    </button>
                    <button className="button secondary" type="button" onClick={() => updateRequest(request._id, "declined")}>
                      Decline
                    </button>
                  </>
                ) : null}
                {request.status === "accepted" ? (
                  <button className="button secondary" type="button" onClick={() => updateRequest(request._id, "returned")}>
                    Mark Returned
                  </button>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {activeTab === "Transactions" ? (
        <div className="stack">
          {transactions.map((transaction) => (
            <div key={transaction._id} className="card transaction-card">
              <div>
                <h3>{transaction.description}</h3>
                <p className="muted">{new Date(transaction.createdAt).toLocaleDateString()}</p>
              </div>
              <strong className={transaction.amount >= 0 ? "positive" : "negative"}>
                {transaction.amount >= 0 ? "+" : ""}
                {transaction.amount}
              </strong>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
