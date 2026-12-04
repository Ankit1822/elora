
import { useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "General Enquiry",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Frontend demo: no email is sent.
    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "General Enquiry",
      message: "",
    });
  };

  return (
    <main className="contact-page">
      {/* Hero */}
      <section className="contact-hero">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span>WE WOULD LOVE TO HEAR FROM YOU</span>
          <h1>
            Let's Start
            <br />
            <em>A Conversation.</em>
          </h1>
          <p>
            Whether you need assistance or simply want to
            know more about ÉLORA, we're here to help.
          </p>
        </motion.div>
      </section>

      {/* Contact Content */}
      <section className="contact-main">
        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="contact-eyebrow">GET IN TOUCH</span>
          <h2>We're here for you.</h2>

          <p className="contact-description">
            Every ÉLORA experience matters to us. Send us
            your question, feedback or enquiry, and we'll
            be happy to assist.
          </p>

          <div className="contact-info-item">
            <span>01</span>
            <div>
              <h3>Customer Care</h3>
              <p>
                Need help with an order or product?
                Send us a message using the contact form.
              </p>
            </div>
          </div>

          <div className="contact-info-item">
            <span>02</span>
            <div>
              <h3>Product Enquiries</h3>
              <p>
                Curious about a fragrance? We'd love to
                help you discover your signature scent.
              </p>
            </div>
          </div>

          <div className="contact-info-item">
            <span>03</span>
            <div>
              <h3>Order Assistance</h3>
              <p>
                Need help with an order? Visit your
                account to explore your order history.
              </p>
              <Link to="/my-orders">
                VIEW MY ORDERS ↗
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          className="contact-form-wrapper"
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="contact-form-heading">
            <span>YOUR MESSAGE</span>
            <h2>Send an Enquiry</h2>
            <p>
              Fill in the details below and share your
              thoughts with us.
            </p>
          </div>

          {submitted ? (
            <div className="contact-success" role="status">
              <span className="contact-success-mark">✓</span>
              <h3>Thank You</h3>
              <p>
                Your message has been submitted in this demo.
                No email has been sent.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
              >
                SEND ANOTHER MESSAGE
              </button>
            </div>
          ) : (
            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >
              <label className="contact-field">
                Your Name
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </label>

              <label className="contact-field">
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

              <label className="contact-field">
                Subject
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                >
                  <option>General Enquiry</option>
                  <option>Order Assistance</option>
                  <option>Product Information</option>
                  <option>Feedback</option>
                  <option>Other</option>
                </select>
              </label>

              <label className="contact-field">
                Your Message
                <textarea
                  name="message"
                  rows="5"
                  placeholder="How can we help you?"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </label>

              <button
                type="submit"
                className="contact-submit"
              >
                SEND MESSAGE <span>↗</span>
              </button>

              <p className="contact-form-note">
                This is a frontend demonstration. Your
                message will not be sent to an email address.
              </p>
            </form>
          )}
        </motion.div>
      </section>

      {/* FAQ */}
      <section className="contact-faq">
        <div className="contact-faq-heading">
          <span>NEED A LITTLE HELP?</span>
          <h2>Frequently Asked Questions</h2>
          <p>
            A few helpful answers to make your ÉLORA
            experience effortless.
          </p>
        </div>

        <div className="contact-faq-list">
          <details>
            <summary>How can I explore your fragrances?</summary>
            <p>
              Visit our Collection page to explore the
              available fragrances, descriptions and sizes.
            </p>
          </details>

          <details>
            <summary>How can I check my order details?</summary>
            <p>
              Open the My Orders page to view the demo
              orders saved in your current browser.
            </p>
          </details>

          <details>
            <summary>Can I change or cancel an order?</summary>
            <p>
              Order changes and cancellations are not
              currently supported in this frontend demo.
            </p>
          </details>

          <details>
            <summary>Are online payments available?</summary>
            <p>
              Online payment is currently a demonstration
              option only. No real payment is processed.
            </p>
          </details>
        </div>
      </section>

      {/* Closing */}
      <section className="contact-closing">
        <span>ÉLORA · LUXURY BEYOND FRAGRANCE</span>
        <h2>
          Every detail.
          <br />
          <em>Every impression.</em>
        </h2>
        <Link to="/collection">
          DISCOVER ÉLORA ↗
        </Link>
      </section>
    </main>
  );
}

export default Contact;
