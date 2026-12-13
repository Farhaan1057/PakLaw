import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/account-menu.css";

const ROLE_LABELS = {
  admin: "Administrator",
  lawyer: "Lawyer",
  citizen: "Citizen",
};

function getInitials(user) {
  const name = user?.fullName?.trim();

  if (name) {
    const parts = name.split(/\s+/).filter(Boolean);

    if (parts.length === 1) {
      return parts[0].slice(0, 2).toUpperCase();
    }

    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  if (user?.email) {
    return user.email[0].toUpperCase();
  }

  return "?";
}

function Header({ darkMode, onToggleTheme }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;

    function handlePointerDown(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  function handleAccountNavigate() {
    setMenuOpen(false);
    navigate(user.role === "admin" ? "/admin" : "/account");
  }

  function handleSignOut() {
    setMenuOpen(false);
    logout();
    navigate("/");
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="wordmark">
          PakLaw<span>.</span>
        </Link>

        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/platform">Platform</NavLink>
          <NavLink to="/users">For users</NavLink>
          <NavLink to="/legal">Legal Research</NavLink>
        </nav>

        <div className="header-actions">
          {user ? (
            <div className="account-menu" ref={menuRef}>
              <button
                type="button"
                className="account-avatar-button"
                onClick={() => setMenuOpen((previous) => !previous)}
                aria-haspopup="true"
                aria-expanded={menuOpen}
                aria-label="Account menu"
              >
                <span className="account-avatar" aria-hidden="true">
                  {getInitials(user)}
                </span>
              </button>

              {menuOpen && (
                <div className="account-dropdown" role="menu">
                  <div className="account-dropdown-header">
                    <span className="account-avatar account-avatar-large" aria-hidden="true">
                      {getInitials(user)}
                    </span>

                    <div className="account-dropdown-identity">
                      <strong>{user.fullName || "Account"}</strong>
                      <span>{user.email}</span>
                      <span className="account-role-badge">
                        {ROLE_LABELS[user.role] || user.role}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="account-dropdown-item"
                    role="menuitem"
                    onClick={handleAccountNavigate}
                  >
                    {user.role === "admin" ? "Admin dashboard" : "My account"}
                  </button>

                  <button
                    type="button"
                    className="account-dropdown-item account-dropdown-signout"
                    role="menuitem"
                    onClick={handleSignOut}
                  >
                    Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="header-signin">
                Sign in
              </Link>

              <Link to="/register" className="header-register">
                Create account
              </Link>
            </>
          )}

          <button
            className="theme-toggle"
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${darkMode ? "light" : "dark"} theme`}
            title={`Switch to ${darkMode ? "light" : "dark"} theme`}
          >
            {darkMode ? "☼" : "◐"}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;