
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { useWishlist } from "../context/WishlistContext";
import "./ProductCard.css";

function ProductCard({ product }) {
  const { isInWishlist, toggleWishlist } = useWishlist();

  const wishlisted = isInWishlist(product.id);

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();

    toggleWishlist(product);
  };

  return (
    <motion.div
      className="product-card"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="product-card-image">

        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
          />
        </Link>

        {product.tag && (
          <span className="product-tag">
            {product.tag}
          </span>
        )}

        {/* Wishlist Button */}
        <button
          className={`wishlist-button ${
            wishlisted ? "wishlisted" : ""
          }`}
          onClick={handleWishlist}
          aria-label={
            wishlisted
              ? "Remove from wishlist"
              : "Add to wishlist"
          }
          title={
            wishlisted
              ? "Remove from wishlist"
              : "Add to wishlist"
          }
        >
          <svg
            viewBox="0 0 24 24"
            fill={wishlisted ? "currentColor" : "none"}
          >
            <path
              d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

      </div>

      <div className="product-card-info">

        <span className="product-card-category">
          {product.category}
        </span>

        <Link
          to={`/product/${product.id}`}
          className="product-card-name"
        >
          <h3>{product.name}</h3>
        </Link>

        <p className="product-card-notes">
          {product.notes}
        </p>

        <div className="product-card-bottom">
          <span className="product-card-price">
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          <Link
            to={`/product/${product.id}`}
            className="product-card-view"
          >
            DISCOVER
          </Link>
        </div>

      </div>
    </motion.div>
  );
}

export default ProductCard;
