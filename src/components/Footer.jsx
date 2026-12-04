
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">

      <div className="footer-main">

        {/* Brand */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            ÉLORA
          </Link>

          <span className="footer-brand-subtitle">
            THE ART OF FINE FRAGRANCE
          </span>

          <p>
            Fragrance is more than a scent.
            It is an expression of who you are.
            Discover the world of ÉLORA.
          </p>

          <div className="footer-socials">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">IG</a>
            <a href="https://pinterest.com" target="_blank" rel="noreferrer" aria-label="Pinterest">PI</a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">FB</a>
          </div>
        </div>

        {/* Explore */}
        <div className="footer-column">
          <h3>EXPLORE</h3>
          <Link to="/">Home</Link>
          <Link to="/collection">Our Collection</Link>
          <Link to="/about">Our Story</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        {/* Customer Care */}
        <div className="footer-column">
          <h3>CUSTOMER CARE</h3>
          <Link to="/contact">Help & Support</Link>
          <Link to="/shipping">Shipping Policy</Link>
          <Link to="/returns">Returns & Refunds</Link>
          <Link to="/faq">FAQs</Link>
        </div>

        {/* Information */}
        <div className="footer-column">
          <h3>INFORMATION</h3>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
          <Link to="/contact">Get in Touch</Link>
        </div>

      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <span>
          © {currentYear} ÉLORA PARFUMS. ALL RIGHTS RESERVED.
        </span>

        <span className="footer-bottom-center">
          MADE WITH AN EYE FOR DETAIL.
        </span>

        <Link to="/">BACK TO TOP ↑</Link>
      </div>

    </footer>
  );
}

export default Footer;
