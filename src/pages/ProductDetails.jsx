
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "motion/react";
import products from "../data/products";
import "./ProductDetails.css";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function ProductDetails() {
  const { id } = useParams();

  const { addToCart } = useCart();

  const {
    isInWishlist,
    toggleWishlist,
  } = useWishlist();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const [size, setSize] = useState("100 ML");
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Fragrance Not Found</h2>
        <Link to="/collection">Explore Collection</Link>
      </div>
    );
  }

  const price =
    size === "50 ML"
      ? Math.round(product.price * 0.65)
      : product.price;

  const wishlisted = isInWishlist(product.id);

  const images = [
    product.image,
    "https://images.unsplash.com/photo-1541643600914-78b084683601?w=900&q=85",
    "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=900&q=85",
  ];

  // Add to Cart
  const handleAddToCart = () => {
    addToCart(product, size, price, quantity);

    alert(`${product.name} added to your bag!`);
  };

  // Toggle Wishlist
  const handleWishlist = () => {
    toggleWishlist(product);

    if (wishlisted) {
      alert(`${product.name} removed from wishlist!`);
    } else {
      alert(`${product.name} added to wishlist!`);
    }
  };

  return (
    <main className="product-details-page">

      {/* Breadcrumb */}
      <div className="product-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/collection">Collection</Link>
        <span>/</span>
        <span>{product.name}</span>
      </div>

      <section className="product-details-container">

        {/* Image Gallery */}
        <motion.div
          className="product-gallery"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="product-main-image">
            <img
              src={images[activeImage]}
              alt={product.name}
            />

            {product.tag && (
              <span className="details-product-tag">
                {product.tag}
              </span>
            )}
          </div>

          <div className="product-thumbnails">
            {images.map((image, index) => (
              <button
                key={index}
                className={
                  activeImage === index
                    ? "thumbnail active-thumbnail"
                    : "thumbnail"
                }
                onClick={() => setActiveImage(index)}
              >
                <img
                  src={image}
                  alt={`${product.name} view ${index + 1}`}
                />
              </button>
            ))}
          </div>
        </motion.div>

        {/* Product Information */}
        <motion.div
          className="product-information"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <span className="details-category">
            ÉLORA · {product.category}
          </span>

          <h1>{product.name}</h1>

          <p className="details-notes">
            {product.notes}
          </p>

          <div className="details-divider" />

          {/* Price */}
          <div className="details-price">
            ₹{price.toLocaleString("en-IN")}
            <span>INCLUSIVE OF ALL TAXES</span>
          </div>

          <p className="details-description">
            {product.description}
          </p>

          {/* Size Selection */}
          <div className="size-selection">
            <span>SELECT SIZE</span>

            <div className="size-options">
              {["50 ML", "100 ML"].map((item) => (
                <button
                  key={item}
                  className={
                    size === item
                      ? "size-option selected-size"
                      : "size-option"
                  }
                  onClick={() => setSize(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="quantity-selection">
            <span>QUANTITY</span>

            <div className="quantity-control">
              <button
                onClick={() =>
                  setQuantity((prev) => Math.max(1, prev - 1))
                }
                aria-label="Decrease quantity"
              >
                −
              </button>

              <span>{quantity}</span>

              <button
                onClick={() =>
                  setQuantity((prev) => prev + 1)
                }
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="product-action-buttons">

            <button
              className="add-to-cart-button"
              onClick={handleAddToCart}
            >
              ADD TO BAG — ₹
              {(price * quantity).toLocaleString("en-IN")}
            </button>

            {/* Wishlist Button */}
            <button
              className={`details-wishlist-button ${
                wishlisted ? "details-wishlisted" : ""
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

          {/* Extra Information */}
          <div className="details-extra">
            <p>✧ Carefully curated fragrance compositions</p>
            <p>✧ An expression of timeless elegance</p>
            <p>✧ Premium fragrance experience</p>
          </div>

          <Link to="/collection" className="back-collection">
            ← BACK TO COLLECTION
          </Link>

        </motion.div>
      </section>
    </main>
  );
}

export default ProductDetails;
