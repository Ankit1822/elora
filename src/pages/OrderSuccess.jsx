
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import "./OrderSuccess.css";

function OrderSuccess() {
  let order = null;

  try {
    order = JSON.parse(
      localStorage.getItem("elora-last-order") || "null"
    );
  } catch {
    order = null;
  }

  const formatPrice = (price) =>
    `₹${price.toLocaleString("en-IN")}`;

  if (!order) {
    return (
      <main className="order-success-page">
        <div className="order-not-found">
          <h1>No Recent Order Found</h1>
          <p>Your order details are not available.</p>
          <Link to="/collection">
            EXPLORE COLLECTION
          </Link>
        </div>
      </main>
    );
  }

  const orderDate = new Date(order.createdAt).toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <main className="order-success-page">

      <motion.section
        className="order-success-container"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >

        {/* Success Icon */}
        <div className="order-success-icon">
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M5 12.5L10 17L19 7"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Confirmation */}
        <span className="order-success-eyebrow">
          ÉLORA · ORDER CONFIRMATION
        </span>

        <h1>
          Thank You for <i>Your Order.</i>
        </h1>

        <p className="order-success-message">
          Your fragrance selection has been confirmed.
          Thank you for choosing ÉLORA.
        </p>

        {/* Order ID */}
        <div className="order-id-box">
          <span>YOUR ORDER NUMBER</span>
          <strong>{order.orderId}</strong>
          <small>Placed on {orderDate}</small>
        </div>

        {/* Order Status */}
        <div className="order-status">
          <span className="status-dot" />
          ORDER {order.status.toUpperCase()}
        </div>

        {/* Delivery Information */}
        <div className="order-detail-section">
          <h2>Delivery Details</h2>

          <div className="order-customer-details">
            <strong>
              {order.customer.firstName} {order.customer.lastName}
            </strong>

            <p>{order.customer.email}</p>
            <p>{order.customer.phone}</p>

            <p>
              {order.customer.address},{" "}
              {order.customer.city},{" "}
              {order.customer.state} -{" "}
              {order.customer.pincode}
            </p>
          </div>
        </div>

        {/* Ordered Products */}
        <div className="order-detail-section">
          <h2>Order Summary</h2>

          <div className="success-order-items">
            {order.items.map((item) => (
              <div
                className="success-order-item"
                key={`${item.id}-${item.size}`}
              >
                <img src={item.image} alt={item.name} />

                <div className="success-order-item-info">
                  <h3>{item.name}</h3>
                  <p>{item.size} · Qty {item.quantity}</p>
                </div>

                <strong>
                  {formatPrice(item.price * item.quantity)}
                </strong>
              </div>
            ))}
          </div>
        </div>

        {/* Payment & Total */}
        <div className="order-payment-section">
          <div className="order-total-row">
            <span>Subtotal</span>
            <span>{formatPrice(order.subtotal)}</span>
          </div>

          <div className="order-total-row">
            <span>Shipping</span>
            <span>
              {order.shipping === 0
                ? "FREE"
                : formatPrice(order.shipping)}
            </span>
          </div>

          <div className="order-total-row">
            <span>Payment Method</span>
            <span>
              {order.paymentMethod === "cod"
                ? "Cash on Delivery"
                : "Online Payment (Demo)"}
            </span>
          </div>

          <div className="order-final-total">
            <span>Total Paid / Payable</span>
            <strong>{formatPrice(order.total)}</strong>
          </div>
        </div>

        {/* Actions */}
        <div className="order-success-actions">
          <Link to="/collection">
            CONTINUE SHOPPING
          </Link>
        </div>

        <p className="order-footer-note">
          THANK YOU FOR BEING PART OF THE ÉLORA EXPERIENCE.
        </p>

      </motion.section>
    </main>
  );
}

export default OrderSuccess;
