
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { useCart } from "../context/CartContext";
import "./Checkout.css";

function Checkout() {
  const { cart, subtotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("cod");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const shipping = subtotal >= 5000 ? 0 : 150;
  const total = subtotal + shipping;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Save Demo Order
  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your bag is empty!");
      navigate("/collection");
      return;
    }

    const orderId = `ELR-${Date.now().toString().slice(-8)}`;

    const orderDetails = {
      orderId,
      customer: formData,
      items: cart,
      subtotal,
      shipping,
      total,
      paymentMethod,
      status: "Confirmed",
      createdAt: new Date().toISOString(),
    };

    try {
      // Get Previous Orders
      const previousOrders = JSON.parse(
        localStorage.getItem("elora-orders") || "[]"
      );

      // Add New Order
      const updatedOrders = [orderDetails, ...previousOrders];

      // Save All Orders
      localStorage.setItem(
        "elora-orders",
        JSON.stringify(updatedOrders)
      );

      // Save Latest Order
      localStorage.setItem(
        "elora-last-order",
        JSON.stringify(orderDetails)
      );

      // Clear Cart
      clearCart();

      // Navigate to Success Page
      navigate("/order-success");
    } catch (error) {
      console.error("Order saving failed:", error);
      alert("Unable to save your order. Please try again.");
    }
  };

  // Empty Cart
  if (cart.length === 0) {
    return (
      <main className="checkout-empty">
        <h2>Your bag is empty</h2>

        <p>
          Add something beautiful before proceeding to checkout.
        </p>

        <Link to="/collection">
          EXPLORE COLLECTION
        </Link>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      {/* Header */}
      <section className="checkout-header">
        <span>ÉLORA · SECURE CHECKOUT</span>

        <h1>Complete Your Order</h1>

        <p>A little luxury is on its way.</p>
      </section>

      <form
        className="checkout-layout"
        onSubmit={handlePlaceOrder}
      >
        {/* Left: Customer Details */}
        <motion.section
          className="checkout-form-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Contact Information */}
          <div className="checkout-block">
            <div className="checkout-section-heading">
              <span>01</span>
              <h2>Contact Information</h2>
            </div>

            <div className="checkout-input-grid">
              <label className="checkout-field full-field">
                Email Address

                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </label>

              <label className="checkout-field full-field">
                Phone Number

                <input
                  type="tel"
                  name="phone"
                  placeholder="10-digit mobile number"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </label>
            </div>
          </div>

          {/* Delivery Address */}
          <div className="checkout-block">
            <div className="checkout-section-heading">
              <span>02</span>
              <h2>Delivery Address</h2>
            </div>

            <div className="checkout-input-grid">
              <label className="checkout-field">
                First Name

                <input
                  type="text"
                  name="firstName"
                  placeholder="First name"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
              </label>

              <label className="checkout-field">
                Last Name

                <input
                  type="text"
                  name="lastName"
                  placeholder="Last name"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </label>

              <label className="checkout-field full-field">
                Street Address

                <input
                  type="text"
                  name="address"
                  placeholder="House no., street, area"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </label>

              <label className="checkout-field">
                City

                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
              </label>

              <label className="checkout-field">
                State

                <input
                  type="text"
                  name="state"
                  placeholder="State"
                  value={formData.state}
                  onChange={handleChange}
                  required
                />
              </label>

              <label className="checkout-field full-field">
                PIN Code

                <input
                  type="text"
                  name="pincode"
                  placeholder="6-digit PIN code"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  value={formData.pincode}
                  onChange={handleChange}
                  required
                />
              </label>
            </div>
          </div>

          {/* Payment Method */}
          <div className="checkout-block">
            <div className="checkout-section-heading">
              <span>03</span>
              <h2>Payment Method</h2>
            </div>

            <div className="payment-options">
              <label
                className={`payment-option ${
                  paymentMethod === "cod" ? "selected-payment" : ""
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={(e) =>
                    setPaymentMethod(e.target.value)
                  }
                />

                <span className="payment-option-text">
                  <strong>Cash on Delivery</strong>
                  <small>Pay when your order arrives</small>
                </span>
              </label>

              <label
                className={`payment-option ${
                  paymentMethod === "online" ? "selected-payment" : ""
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value="online"
                  checked={paymentMethod === "online"}
                  onChange={(e) =>
                    setPaymentMethod(e.target.value)
                  }
                />

                <span className="payment-option-text">
                  <strong>Online Payment</strong>
                  <small>
                    Demo option · No real payment will be taken
                  </small>
                </span>
              </label>
            </div>
          </div>

          {/* Place Order */}
          <button
            type="submit"
            className="checkout-place-order"
          >
            PLACE DEMO ORDER · ₹
            {total.toLocaleString("en-IN")}
          </button>

          <p className="checkout-demo-note">
            This is a frontend demonstration. No actual payment
            or delivery request will be created.
          </p>
        </motion.section>

        {/* Right: Order Summary */}
        <motion.aside
          className="checkout-summary"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <h2>Order Summary</h2>

          {/* Products */}
          <div className="checkout-items">
            {cart.map((item) => (
              <div
                className="checkout-item"
                key={`${item.id}-${item.size}`}
              >
                <div className="checkout-item-image">
                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <span>{item.quantity}</span>
                </div>

                <div className="checkout-item-details">
                  <h3>{item.name}</h3>

                  <p>{item.size}</p>

                  <span>
                    ₹{(
                      item.price * item.quantity
                    ).toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="checkout-summary-divider" />

          {/* Subtotal */}
          <div className="checkout-summary-row">
            <span>Subtotal</span>

            <span>
              ₹{subtotal.toLocaleString("en-IN")}
            </span>
          </div>

          {/* Shipping */}
          <div className="checkout-summary-row">
            <span>Shipping</span>

            <span>
              {shipping === 0
                ? "FREE"
                : `₹${shipping.toLocaleString("en-IN")}`}
            </span>
          </div>

          {shipping > 0 && (
            <p className="checkout-shipping-message">
              Add ₹{(5000 - subtotal).toLocaleString("en-IN")} more
              for free shipping.
            </p>
          )}

          <div className="checkout-summary-divider" />

          {/* Total */}
          <div className="checkout-total-row">
            <span>Total</span>

            <strong>
              ₹{total.toLocaleString("en-IN")}
            </strong>
          </div>

          <p className="checkout-tax-note">
            Inclusive of applicable taxes
          </p>

          <Link
            to="/cart"
            className="checkout-back-cart"
          >
            ← BACK TO BAG
          </Link>
        </motion.aside>
      </form>
    </main>
  );
}

export default Checkout;
