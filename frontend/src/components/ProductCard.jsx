import {
  motion,
  useReducedMotion,
} from "motion/react";

import { ShoppingBag } from "lucide-react";

import { formatCurrency } from "../utils/currency";

import "../styles/ProductCard.css";

function ProductCard({ product, index, onAddToCart }) {
  const reduceMotion = useReducedMotion();

  const isAvailable = product.stock > 0;

  return (
    <motion.article
      className="product-card"

      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: 40,
            }
      }

      whileInView={{
        opacity: 1,
        y: 0,
      }}

      viewport={{
        once: true,
        amount: 0.15,
      }}

      transition={{
        duration: reduceMotion ? 0 : 0.6,
        delay: reduceMotion ? 0 : (index % 4) * 0.1,
      }}
    >

      {/* Product image */}

      <div className="product-image">

        {product.badge && (
          <span className="product-badge">
            {product.badge}
          </span>
        )}

        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
        />

      </div>

      {/* Product information */}

      <div className="product-info">

        <h3>{product.name}</h3>

        <p className="product-description">
          {product.description}
        </p>

        <div className="product-price">
          {formatCurrency(product.price)}
        </div>

        <button
          type="button"
          className="add-cart-btn"
          disabled={!isAvailable || !onAddToCart}
          onClick={() => onAddToCart(product)}
        >
          <ShoppingBag size={18} />

          {isAvailable ? "Add to Bag" : "Out of Stock"}
        </button>

      </div>

    </motion.article>
  );
}

export default ProductCard;