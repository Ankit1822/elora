
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import "./Home.css";
import FeaturedProducts from "../components/FeaturedProducts";
import BrandStory from "../components/BrandStory";
import FragranceExperience from "../components/FragranceExperience";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";
function Home() {
  return (
    <main className="home">

      <section className="hero-section">

        {/* Hero Content */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <span className="hero-eyebrow">
            THE ART OF FINE FRAGRANCE
          </span>

          <h1 className="hero-title">
            A Scent That
            <br />
            <span>Defines You.</span>
          </h1>

          <p className="hero-description">
            Discover the essence of timeless elegance.
            Crafted for those who leave an impression
            without saying a word.
          </p>

          <div className="hero-actions">
            <Link to="/collection" className="hero-button">
              Explore Collection
              <span>↗</span>
            </Link>

            <Link to="/about" className="hero-secondary">
              Discover Our Story
            </Link>
          </div>

          <div className="hero-bottom-note">
            <span>01 / 04</span>
            <span>CRAFTED TO BE REMEMBERED</span>
          </div>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          className="hero-image-wrapper"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
        >
          <img
            src="https://images.unsplash.com/photo-1594035910387-fea47794261f?w=1200&q=85"
            alt="ÉLORA luxury perfume fragrance"
            className="hero-image"
          />

          <div className="image-caption">
            <span>ÉLORA SIGNATURE</span>
            <span>EAU DE PARFUM · 100 ML</span>
          </div>
        </motion.div>

       

      </section>
         <FeaturedProducts />
         <BrandStory />
         <FragranceExperience />
         <Newsletter />
<Footer />
    </main>
  );
}

export default Home;
