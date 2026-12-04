
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import "./Wishlist.css";

function Wishlist() {
  const {
    wishlist,
    removeFromWishlist,
    clearWishlist,
  } = useWishlist();

  const { addToCart } = useCart();

  const handleMoveToBag = (product) => {
    addToCart(product, "100 ML", product.price, 1);

    removeFromWishlist(product.id);

    alert(`${product.name} added to your bag!`);
  };

  return (
    <main className="wishlist-page">

      {/* Header */}
      <section className="wishlist-header">
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          YOUR PERSONAL COLLECTION
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Your Wishlist
        </motion.h1>

        <p>
          A collection of fragrances that speak to you.
        </p>
      </section>

      {/* Wishlist Content */}
      <section className="wishlist-content">

        {wishlist.length === 0 ? (
          <motion.div
            className="wishlist-empty"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="empty-heart">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <h2>Your wishlist is waiting</h2>

            <p>
              Discover fragrances that capture your personality
              and save the ones you love.
            </p>

            <Link
              to="/collection"
              className="wishlist-explore-button"
            >
              EXPLORE COLLECTION
            </Link>
          </motion.div>
        ) : (
          <>
            {/* Wishlist Top Bar */}
            <div className="wishlist-toolbar">
              <span>
                {wishlist.length} SAVED FRAGRANCE
                {wishlist.length > 1 ? "S" : ""}
              </span>

              <button onClick={clearWishlist}>
                CLEAR ALL
              </button>
            </div>

            {/* Wishlist Grid */}
            <div className="wishlist-grid">
              {wishlist.map((product, index) => (
                <motion.article
                  className="wishlist-card"
                  key={product.id}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.08,
                  }}
                >
                  <div className="wishlist-card-image">
                    <Link to={`/product/${product.id}`}>
                      <img
                        src={product.image}
                        alt={product.name}
                      />
                    </Link>

                    {product.tag && (
                      <span className="wishlist-product-tag">
                        {product.tag}
                      </span>
                    )}

                    <button
                      className="wishlist-remove-icon"
                      onClick={() =>
                        removeFromWishlist(product.id)
                      }
                      aria-label={`Remove ${product.name}`}
                      title="Remove from wishlist"
                    >
                      ×
                    </button>
                  </div>

                  <div className="wishlist-card-info">
                    <span className="wishlist-category">
                      {product.category}
                    </span>

                    <Link to={`/product/${product.id}`}>
                      <h3>{product.name}</h3>
                    </Link>

                    <p className="wishlist-notes">
                      {product.notes}
                    </p>

                    <div className="wishlist-price">
                      ₹{product.price.toLocaleString("en-IN")}
                    </div>

                    <button
                      className="wishlist-add-button"
                      onClick={() => handleMoveToBag(product)}
                    >
                      MOVE TO BAG
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </>
        )}

      </section>
    </main>
  );
}

export default Wishlist;
