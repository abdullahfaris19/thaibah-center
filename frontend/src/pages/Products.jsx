import { useSearchParams } from "react-router";

import { motion, useReducedMotion } from "motion/react";

import products from "../data/products";
import ProductCard from "../components/ProductCard";

import "../styles/Products.css";

const categories = [
  { id: "all", name: "All Items" },
  { id: "chocolate", name: "Chocolate Items" },
  { id: "candy", name: "Candy & Confections" },
  { id: "islamic", name: "Islamic Items" },
];

function Products() {
  const [searchParams, setSearchParams] = useSearchParams();

  const reduceMotion = useReducedMotion();

  const requestedCategory = searchParams.get("category");

  const selectedCategory = categories.some(
    (category) => category.id === requestedCategory
  )
    ? requestedCategory
    : "all";

  // Filter products

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter(
          (product) => product.category === selectedCategory
        );

  // Change selected category

  function handleCategoryChange(category) {
    if (category === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  }

  return (
    <section className="products-page">

      {/* Products banner */}

      <div className="products-banner">

        <motion.div
          className="container"
          initial={
            reduceMotion ? false : { opacity: 0, y: 30 }
          }
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
          }}
        >

          <span className="products-label">
            Thaibah Center Boutique
          </span>

          <h1>Chocolates, Candy & Islamic Gifts</h1>

          <p>
            Browse our full collection of handcrafted pralines,
            rosewater confections and meaningful keepsake gift sets.
          </p>

        </motion.div>

      </div>

      {/* Products section */}

      <div className="container products-container">

        {/* Category filters */}

        <div className="products-toolbar">

          <div className="product-filters">

            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                className={
                  selectedCategory === category.id
                    ? "filter-btn active"
                    : "filter-btn"
                }
                onClick={() =>
                  handleCategoryChange(category.id)
                }
                aria-pressed={
                  selectedCategory === category.id
                }
              >
                {category.name}
              </button>
            ))}

          </div>

          {/* Product count */}

          <p className="product-count" aria-live="polite">
            Showing {filteredProducts.length} items
          </p>

        </div>

        {/* Product grid */}

        <motion.div
          className="products-grid"
          key={selectedCategory}
          initial={
            reduceMotion ? false : { opacity: 0 }
          }
          animate={{ opacity: 1 }}
          transition={{
            duration: reduceMotion ? 0 : 0.4,
          }}
        >

          {filteredProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
            />
          ))}

        </motion.div>

        {/* Empty products message */}

        {filteredProducts.length === 0 && (
          <div className="empty-products">
            <h2>No products found</h2>

            <p>Please try another category.</p>
          </div>
        )}

      </div>

    </section>
  );
}

export default Products;