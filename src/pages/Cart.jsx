
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { useCart } from "../context/CartContext";
import "./Cart.css";

function Cart() {
  const navigate = useNavigate();

  const {
    cart,
    cartCount,
    subtotal,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const shipping = subtotal >= 5000 || subtotal === 0 ? 0 : 150;
  const total = subtotal + shipping;

  const formatPrice = (price) =>
    `₹${price.toLocaleString("en-IN")}`;

  const handleCheckout = () => {
    navigate("/checkout");
  };

  if (cart.length === 0) {
    return (
      <main className="cart-page">
        <div className="empty-cart">
          <span className="empty-cart-icon">♧</span>

          <span className="cart-eyebrow">
            YOUR ÉLORA BAG
          </span>

          <h1>Your Bag is Empty.</h1>

          <p>
            Discover fragrances that express
            your individuality and elegance.
          </p>

          <Link to="/collection" className="continue-shopping">
            EXPLORE COLLECTION <span>↗</span>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">

      {/* Heading */}
      <section className="cart-header">
        <span className="cart-eyebrow">
          YOUR ÉLORA EXPERIENCE
        </span>

        <h1>Shopping <i>Bag.</i></h1>

        <p>{cartCount} ITEMS IN YOUR BAG</p>
      </section>

      <section className="cart-layout">

        {/* Cart Items */}
        <div className="cart-items-section">

          <div className="cart-items-heading">
            <h2>Your Selection</h2>

            <button onClick={clearCart}>
              CLEAR BAG
            </button>
          </div>

          {cart.map((item, index) => (
            <motion.article
              className="cart-item"
              key={`${item.id}-${item.size}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link to={`/product/${item.id}`}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-image"
                />
              </Link>

              <div className="cart-item-details">
                <span className="cart-item-category">
                  ÉLORA FRAGRANCE
                </span>

                <Link to={`/product/${item.id}`}>
                  <h3>{item.name}</h3>
                </Link>

                <p>SIZE: {item.size}</p>

                <span className="cart-item-price">
                  {formatPrice(item.price)}
                </span>

                <div className="cart-item-actions">

                  <div className="cart-quantity">
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.size,
                          item.quantity - 1
                        )
                      }
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.size,
                          item.quantity + 1
                        )
                      }
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="remove-item"
                    onClick={() =>
                      removeFromCart(item.id, item.size)
                    }
                  >
                    REMOVE
                  </button>

                </div>
              </div>

              <span className="cart-item-total">
                {formatPrice(item.price * item.quantity)}
              </span>

            </motion.article>
          ))}

          <Link to="/collection" className="continue-link">
            ← CONTINUE SHOPPING
          </Link>

        </div>

        {/* Order Summary */}
        <aside className="cart-summary">

          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal ({cartCount} items)</span>
            <span>{formatPrice(subtotal)}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span>
              {shipping === 0 ? "FREE" : formatPrice(shipping)}
            </span>
          </div>

          {subtotal > 0 && subtotal < 5000 && (
            <p className="shipping-message">
              Add {formatPrice(5000 - subtotal)} more
              for complimentary shipping.
            </p>
          )}

          <div className="summary-divider" />

          <div className="summary-total">
            <span>Total</span>
            <strong>{formatPrice(total)}</strong>
          </div>

          <p className="tax-note">
            Inclusive of applicable taxes.
          </p>

          {/* Checkout Navigation */}
          <button
            className="checkout-button"
            onClick={handleCheckout}
          >
            PROCEED TO CHECKOUT ↗
          </button>

          <p className="secure-note">
            A REFINED EXPERIENCE, FROM START TO FINISH.
          </p>

        </aside>

      </section>

    </main>
  );
}

export default Cart;
