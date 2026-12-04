
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import "./About.css";

function About() {
  return (
    <main className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero-image" />

        <motion.div
          className="about-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span>THE WORLD OF ÉLORA</span>
          <h1>
            More Than
            <br />
            <em>A Fragrance.</em>
          </h1>
          <p>
            An expression of identity, elegance and the art
            of leaving a lasting impression.
          </p>

          <a href="#our-story" className="about-hero-link">
            DISCOVER OUR STORY
            <span>↓</span>
          </a>
        </motion.div>
      </section>

      {/* Introduction */}
      <section className="about-intro" id="our-story">
        <motion.div
          className="about-intro-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>OUR STORY</span>
          <h2>
            The art of being
            <br />
            <em>unforgettable.</em>
          </h2>
        </motion.div>

        <motion.div
          className="about-intro-text"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p>
            At ÉLORA, we believe fragrance is more than something
            you wear. It is a personal signature, a memory waiting
            to be created, and an invisible expression of who you are.
          </p>

          <p>
            Inspired by timeless elegance and the beauty of
            individuality, our world is built around fragrances
            that complement every moment and leave an impression
            long after you have left the room.
          </p>
        </motion.div>
      </section>

      {/* Brand Image */}
      <section className="about-image-section">
        <div className="about-editorial-image" />
        <div className="about-image-caption">
          <span>ÉLORA · THE ART OF FRAGRANCE</span>
          <span>01 / OUR PHILOSOPHY</span>
        </div>
      </section>

      {/* Philosophy */}
      <section className="about-philosophy">
        <div className="about-philosophy-heading">
          <span>WHAT DEFINES US</span>
          <h2>Our Philosophy</h2>
          <p>
            Every detail matters. Every note has a purpose.
            Every fragrance tells a story.
          </p>
        </div>

        <div className="about-values-grid">
          <motion.article
            className="about-value-card"
            whileHover={{ y: -7 }}
          >
            <span>01</span>
            <h3>Individuality</h3>
            <p>
              Fragrance should feel personal. We celebrate
              the unique character and expression of every individual.
            </p>
          </motion.article>

          <motion.article
            className="about-value-card"
            whileHover={{ y: -7 }}
          >
            <span>02</span>
            <h3>Timeless Elegance</h3>
            <p>
              We draw inspiration from understated luxury,
              refined details and beauty that never goes out of style.
            </p>
          </motion.article>

          <motion.article
            className="about-value-card"
            whileHover={{ y: -7 }}
          >
            <span>03</span>
            <h3>Artistry</h3>
            <p>
              We see fragrance as an art form, where every
              scent note contributes to a distinctive experience.
            </p>
          </motion.article>
        </div>
      </section>

      {/* Closing Banner */}
      <section className="about-closing">
        <div className="about-closing-image" />

        <motion.div
          className="about-closing-content"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>FIND YOUR SIGNATURE</span>
          <h2>
            Let your presence
            <br />
            <em>leave a memory.</em>
          </h2>
          <Link to="/collection">
            EXPLORE THE COLLECTION
            <span>↗</span>
          </Link>
        </motion.div>
      </section>
    </main>
  );
}

export default About;
