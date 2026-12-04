
import { motion } from "motion/react";
import "./FragranceExperience.css";

const fragranceFamilies = [
  {
    id: 1,
    number: "01",
    name: "WOODY",
    subtitle: "Warmth of Nature",
    description:
      "Deep, earthy and sophisticated notes inspired by the richness of nature.",
    notes: "Sandalwood · Cedarwood · Vetiver",
    image:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=900&q=85",
  },
  {
    id: 2,
    number: "02",
    name: "FLORAL",
    subtitle: "Elegance in Bloom",
    description:
      "Delicate floral compositions that capture beauty, softness and timeless elegance.",
    notes: "Rose · Jasmine · White Florals",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900&q=85",
  },
  {
    id: 3,
    number: "03",
    name: "ORIENTAL",
    subtitle: "A Touch of Mystery",
    description:
      "Rich and captivating accords that create a lasting and unforgettable presence.",
    notes: "Amber · Vanilla · Spices",
    image:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=900&q=85",
  },
];

function FragranceExperience() {
  return (
    <section className="fragrance-section">

      {/* Heading */}
      <motion.div
        className="fragrance-heading"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="fragrance-eyebrow">
          DISCOVER YOUR SIGNATURE
        </span>

        <h2 className="fragrance-title">
          The Art of <span>Fragrance.</span>
        </h2>

        <p className="fragrance-intro">
          Every fragrance begins with a story.
          Explore the notes, emotions and inspirations
          behind the art of perfumery.
        </p>
      </motion.div>

      {/* Fragrance Cards */}
      <div className="fragrance-grid">
        {fragranceFamilies.map((item, index) => (
          <motion.article
            className="fragrance-card"
            key={item.id}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: index * 0.15,
            }}
          >
            <div className="fragrance-image-wrapper">
              <img
                src={item.image}
                alt={`${item.name} fragrance ingredients`}
                className="fragrance-image"
                loading="lazy"
              />

              <span className="fragrance-number">
                {item.number}
              </span>
            </div>

            <div className="fragrance-card-content">
              <span className="fragrance-subtitle">
                {item.subtitle}
              </span>

              <h3>{item.name}</h3>

              <p>{item.description}</p>

              <div className="fragrance-notes">
                {item.notes}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="fragrance-footer">
        <span>THE ESSENCE OF ÉLORA</span>
        <span>CRAFTED WITH INTENTION</span>
      </div>

    </section>
  );
}

export default FragranceExperience;
