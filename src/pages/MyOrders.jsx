
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import "./MyOrders.css";

function MyOrders() {
  const [orders] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("elora-orders") || "[]"
      );
    } catch {
      return [];
    }
  });

  const [expandedOrder, setExpandedOrder] = useState(null);

  const formatPrice = (price) =>
    `₹${price.toLocaleString("en-IN")}`;

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  const toggleOrder = (orderId) => {
    setExpandedOrder((prev) =>
      prev === orderId ? null : orderId
    );
  };

  return (
    <main className="my-orders-page">

      {/* Header */}
      <section className="my-orders-header">
        <span>ÉLORA · YOUR ACCOUNT</span>
        <h1>My <i>Orders.</i></h1>
        <p>Every fragrance, a story worth remembering.</p>
      </section>

      <section className="my-orders-content">

        {/* Orders Count */}
        <div className="my-orders-toolbar">
          <span>
            {orders.length} ORDER{orders.length !== 1 ? "S" : ""}
          </span>

          <Link to="/collection">
            CONTINUE SHOPPING ↗
          </Link>
        </div>

        {/* Empty State */}
        {orders.length === 0 ? (
          <motion.div
            className="no-orders"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="no-orders-icon">✧</div>

            <h2>No Orders Yet</h2>

            <p>
              Your fragrance journey starts here.
              Explore our collection and find your signature scent.
            </p>

            <Link to="/collection">
              EXPLORE COLLECTION
            </Link>
          </motion.div>
        ) : (

          /* Orders List */
          <div className="orders-list">

            {orders.map((order, index) => (
              <motion.article
                className="order-history-card"
                key={order.orderId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.07,
                }}
              >

                {/* Order Top */}
                <div className="order-history-top">

                  <div>
                    <span className="order-history-label">
                      ORDER NUMBER
                    </span>

                    <h3>{order.orderId}</h3>
                  </div>

                  <span className="order-history-status">
                    <span />
                    {order.status}
                  </span>

                </div>

                {/* Order Meta */}
                <div className="order-history-meta">

                  <div>
                    <span>ORDER DATE</span>
                    <strong>{formatDate(order.createdAt)}</strong>
                  </div>

                  <div>
                    <span>ITEMS</span>
                    <strong>
                      {order.items.reduce(
                        (sum, item) => sum + item.quantity,
                        0
                      )}
                    </strong>
                  </div>

                  <div>
                    <span>TOTAL</span>
                    <strong>{formatPrice(order.total)}</strong>
                  </div>

                </div>

                {/* Product Preview */}
                <div className="order-history-products">
                  {order.items.slice(0, 3).map((item) => (
                    <img
                      key={`${order.orderId}-${item.id}-${item.size}`}
                      src={item.image}
                      alt={item.name}
                      title={item.name}
                    />
                  ))}

                  {order.items.length > 3 && (
                    <span className="more-order-items">
                      +{order.items.length - 3}
                    </span>
                  )}
                </div>

                {/* Toggle Details */}
                <button
                  className="order-details-toggle"
                  onClick={() => toggleOrder(order.orderId)}
                  aria-expanded={expandedOrder === order.orderId}
                >
                  {expandedOrder === order.orderId
                    ? "HIDE DETAILS −"
                    : "VIEW DETAILS +"}
                </button>

                {/* Expanded Details */}
                <AnimatePresence>
                  {expandedOrder === order.orderId && (
                    <motion.div
                      className="order-expanded-details"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >

                      <div className="order-expanded-inner">

                        <h4>Products</h4>

                        {order.items.map((item) => (
                          <div
                            className="order-detail-product"
                            key={`${order.orderId}-${item.id}-${item.size}`}
                          >
                            <img src={item.image} alt={item.name} />

                            <div>
                              <strong>{item.name}</strong>
                              <p>
                                {item.size} · Quantity {item.quantity}
                              </p>
                            </div>

                            <span>
                              {formatPrice(item.price * item.quantity)}
                            </span>
                          </div>
                        ))}

                        <h4>Delivery Address</h4>

                        <p className="order-delivery-address">
                          {order.customer.firstName}{" "}
                          {order.customer.lastName}
                          <br />
                          {order.customer.address}
                          <br />
                          {order.customer.city},{" "}
                          {order.customer.state} -{" "}
                          {order.customer.pincode}
                          <br />
                          {order.customer.phone}
                          <br />
                          {order.customer.email}
                        </p>

                        <div className="order-detail-total">
                          <span>Subtotal</span>
                          <span>{formatPrice(order.subtotal)}</span>
                        </div>

                        <div className="order-detail-total">
                          <span>Shipping</span>
                          <span>
                            {order.shipping === 0
                              ? "FREE"
                              : formatPrice(order.shipping)}
                          </span>
                        </div>

                        <div className="order-detail-total final">
                          <strong>Order Total</strong>
                          <strong>{formatPrice(order.total)}</strong>
                        </div>

                        <p className="order-payment-info">
                          Payment:{" "}
                          {order.paymentMethod === "cod"
                            ? "Cash on Delivery"
                            : "Online Payment (Demo)"}
                        </p>

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.article>
            ))}

          </div>
        )}

      </section>
    </main>
  );
}

export default MyOrders;
