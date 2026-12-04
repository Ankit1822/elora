
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import "./FeaturedProducts.css";

const products = [
  {
    id: 1,
    name: "NOIR ESSENCE",
    category: "Woody · Amber · Musk",
    price: "₹3,499",
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=900&q=85",
    tag: "BESTSELLER",
  },
  {
    id: 2,
    name: "ROSE ÉCLAT",
    category: "Floral · Rose · Vanilla",
    price: "₹2,999",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?w=900&q=85",
    tag: "SIGNATURE",
  },
  {
    id: 3,
    name: "OUD MYSTIQUE",
    category: "Oud · Spices · Woods",
    price: "₹3,899",
    image:
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=900&q=85",
    tag: "EXCLUSIVE",
  },
];

function FeaturedProducts() {
  return (
    <section className="featured-section">

      <div className="featured-heading">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-eyebrow">
            THE ÉLORA COLLECTION
          </span>

          <h2 className="featured-title">
            Signature <span>Fragrances.</span>
          </h2>

          <p className="featured-description">
            Discover fragrances that capture emotions,
            create memories and define individuality.
          </p>
        </motion.div>

        <Link to="/collection" className="featured-view-all">
          VIEW ALL COLLECTION
          <span>↗</span>
        </Link>
      </div>

      <div className="products-grid">
        {products.map((product, index) => (
          <motion.article
            className="product-card"
            key={product.id}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
          >
            <Link
              to={`/product/${product.id}`}
              className="product-image-link"
            >
              <div className="product-image-wrapper">
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-image"
                  loading="lazy"
                />

                <span className="product-tag">
                  {product.tag}
                </span>

                <span className="product-quick-view">
                  DISCOVER FRAGRANCE ↗
                </span>
              </div>
            </Link>

            <div className="product-info">
              <div>
                <h3 className="product-name">
                  {product.name}
                </h3>

                <p className="product-category">
                  {product.category}
                </p>
              </div>

              <span className="product-price">
                {product.price}
              </span>
            </div>
          </motion.article>
        ))}
      </div>

    </section>
  );
}

export default FeaturedProducts;
