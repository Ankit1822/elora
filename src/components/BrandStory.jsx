
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import "./BrandStory.css";

function BrandStory() {
  return (
    <section className="brand-story">

      {/* Image Side */}
      <motion.div
        className="story-image-wrapper"
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
      >
        <img
          src="https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=1200&q=85"
          alt="ÉLORA luxury fragrance collection"
          className="story-image"
          loading="lazy"
        />

        <div className="story-image-caption">
          THE ART OF PERFUMERY
        </div>
      </motion.div>

      {/* Content Side */}
      <motion.div
        className="story-content"
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.15 }}
      >
        <span className="story-eyebrow">
          OUR PHILOSOPHY
        </span>

        <h2 className="story-title">
          More Than
          <br />
          A <span>Fragrance.</span>
          <br />
          An Identity.
        </h2>

        <p className="story-description">
          At ÉLORA, we believe fragrance is more than
          a beautiful scent. It is an expression of
          individuality, a reflection of emotion and
          a memory waiting to be created.
        </p>

        <p className="story-description second-description">
          Every fragrance tells a story. Every note
          carries a feeling. Our philosophy is rooted
          in timeless elegance, thoughtful composition
          and the art of leaving a lasting impression.
        </p>

        <div className="story-divider" />

        <div className="story-signature">
          <span className="signature-name">ÉLORA</span>
          <span className="signature-caption">
            CREATED TO BE REMEMBERED
          </span>
        </div>

        <Link to="/about" className="story-button">
          DISCOVER OUR STORY
          <span>↗</span>
        </Link>
      </motion.div>

    </section>
  );
}

export default BrandStory;
