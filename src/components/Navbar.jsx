
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import "./Navbar.css";
import { useAuth } from "../context/AuthContext";
function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
const { user, isAuthenticated, logoutUser } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Collection", path: "/collection" },
    { name: "Our Story", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "My Orders", path: "/my-orders" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-inner">

        {/* Mobile Menu Button */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M6 6L18 18M18 6L6 18"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M3 7H21M3 12H21M3 17H21"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>

        {/* Brand Logo */}
        <Link to="/" className="brand-logo" onClick={closeMenu}>
          <span className="brand-name">ÉLORA</span>
          <span className="brand-subtitle">PARFUMS</span>
        </Link>

        {/* Navigation Links */}
        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive ? "nav-link active-link" : "nav-link"
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="nav-actions">

          {/* Theme Toggle */}
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${
              theme === "light" ? "dark" : "light"
            } mode`}
            title="Change theme"
          >
            {theme === "light" ? (
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5
                  A8.5 8.5 0 1 0 20.5 15.5Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none">
                <circle
                  cx="12"
                  cy="12"
                  r="4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M12 2V4M12 20V22M4.93 4.93L6.34 6.34
                  M17.66 17.66L19.07 19.07
                  M2 12H4M20 12H22
                  M4.93 19.07L6.34 17.66
                  M17.66 6.34L19.07 4.93"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>

          {/* Wishlist */}
          <Link
            to="/wishlist"
            className="wishlist-link"
            aria-label={`Wishlist with ${wishlistCount} items`}
            onClick={closeMenu}
          >
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <span className="wishlist-count">
              {wishlistCount}
            </span>
          </Link>


<div className="navbar-account">
  {isAuthenticated ? (
    <div className="navbar-user">
      <span className="navbar-user-name">
        Hello, {user.firstName}
      </span>

      <button
        type="button"
        className="navbar-logout"
        onClick={() => {
          logoutUser();
        }}
      >
        LOGOUT
      </button>
    </div>
  ) : (
    <div className="navbar-auth-links">
      <Link to="/login">SIGN IN</Link>
      <Link to="/register">JOIN ÉLORA</Link>
    </div>
  )}
</div>


          {/* Cart */}
          <Link
            to="/cart"
            className="cart-link"
            aria-label={`Shopping cart with ${cartCount} items`}
            onClick={closeMenu}
          >
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M3 3H5L7.2 14.2C7.4 15.2 8.2 16 9.3 16H17
                C18 16 18.7 15.5 19 14.8L21 8H6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="9" cy="20" r="1" fill="currentColor" />
              <circle cx="18" cy="20" r="1" fill="currentColor" />
            </svg>

            <span className="cart-count">{cartCount}</span>
          </Link>

        </div>
      </div>
    </header>
  );
}

export default Navbar;
