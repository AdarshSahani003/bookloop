import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/browse", label: "Browse" },
  { to: "/post-book", label: "Post Book" },
  { to: "/my-shelf", label: "My Shelf" }
];

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container nav-bar">
          <Link to="/" className="brand">
            <span className="brand-mark">B</span>
            <span>BookLoop</span>
          </Link>
          <nav className="nav-links">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className="nav-link">
                {item.label}
              </NavLink>
            ))}
            {user?.role === "admin" ? (
              <NavLink to="/admin" className="nav-link">
                Admin
              </NavLink>
            ) : null}
          </nav>
          <div className="nav-actions">
            {user ? (
              <>
                <div className="user-badge">
                  <strong>{user.fullName}</strong>
                  <span>{user.profile?.credits ?? 0} credits</span>
                </div>
                <button type="button" className="button ghost" onClick={handleLogout}>
                  Logout
                </button>
              </>
            ) : (
              <Link to="/auth" className="button primary">
                Sign In
              </Link>
            )}
          </div>
        </div>
      </header>
      <main className="container page-shell">{children}</main>
      <footer className="site-footer">
        <div className="container">
          <p className="footer-brand">BookLoop</p>
          <p>Share books. Build community. Grow together.</p>
        </div>
      </footer>
    </div>
  );
}
