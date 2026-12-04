
import { useState } from "react";
import { motion } from "motion/react";
import "./Newsletter.css";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="newsletter-section">

      <motion.div
        className="newsletter-content"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="newsletter-eyebrow">
          THE WORLD OF ÉLORA
        </span>

        <h2 className="newsletter-title">
          A Little More <span>Luxury.</span>
        </h2>

        <p className="newsletter-description">
          Be the first to discover new fragrances,
          exclusive collections and stories from
          the world of ÉLORA.
        </p>

        {submitted ? (
          <p className="newsletter-success" role="status">
            Thank you for joining the world of ÉLORA.
          </p>
        ) : (
          <form
            className="newsletter-form"
            onSubmit={handleSubmit}
          >
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              aria-label="Email address"
            />

            <button type="submit">
              SUBSCRIBE <span>↗</span>
            </button>
          </form>
        )}

        <span className="newsletter-note">
          BY SUBSCRIBING, YOU AGREE TO RECEIVE ÉLORA UPDATES.
        </span>
      </motion.div>

    </section>
  );
}

export default Newsletter;
