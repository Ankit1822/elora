
import { useMemo, useState } from "react";
import { motion } from "motion/react";
import ProductCard from "../components/ProductCard";
import products from "../data/products";
import "./Collection.css";

function Collection() {
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");

  const categories = [
    "All",
    "Woody",
    "Floral",
    "Oriental",
  ];

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (category !== "All") {
      result = result.filter(
        (product) => product.category === category
      );
    }

    if (sort === "low-high") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "high-low") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sort === "name") {
      result.sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    }

    return result;
  }, [category, sort]);

  return (
    <main className="collection-page">

      {/* Collection Hero */}
      <section className="collection-hero">
        <div className="collection-hero-content">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            THE WORLD OF ÉLORA
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            The Fragrance
            <br />
            <i>Collection.</i>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Discover your signature.
            Explore fragrances created to express
            individuality and timeless elegance.
          </motion.p>
        </div>
      </section>

      {/* Collection Products */}
      <section className="collection-content">

        <div className="collection-heading">
          <div>
            <span className="collection-eyebrow">
              CURATED FOR YOU
            </span>

            <h2>Our Fragrances</h2>
          </div>

          <span className="collection-count">
            {filteredProducts.length} PRODUCTS
          </span>
        </div>

        {/* Filters */}
        <div className="collection-toolbar">

          <div className="category-filters">
            {categories.map((item) => (
              <button
                key={item}
                className={
                  category === item
                    ? "category-button selected"
                    : "category-button"
                }
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="sort-wrapper">
            <label htmlFor="product-sort">SORT BY</label>

            <select
              id="product-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>

        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="collection-grid">
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="collection-empty">
            No fragrances found.
          </div>
        )}

      </section>

    </main>
  );
}

export default Collection;
