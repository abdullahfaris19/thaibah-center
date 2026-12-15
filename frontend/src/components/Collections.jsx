import {
  motion,
  useReducedMotion,
} from "motion/react";

import CollectionCard from "./CollectionCard";

import chocolateImage from
  "../assets/images/collection-chocolate.webp";

import candyImage from
  "../assets/images/collection-candy.webp";

import islamicImage from
  "../assets/images/collection-islamic.webp";

import "../styles/Collections.css";

const collections = [
  {
    id: 1,
    title: "Chocolate Items",

    description:
      "Rose-pistachio truffles, luxury pralines and beautifully wrapped chocolate gift boxes.",

    image: chocolateImage,

    alt: "Luxury chocolate gift box with assorted pralines",

    category: "chocolate",
  },

  {
    id: 2,
    title: "Candy & Confections",

    description:
      "Delicate Turkish delights, rosewater sweets and colourful handcrafted confections.",

    image: candyImage,

    alt: "Rose Turkish delights and pastel wrapped sweets",

    category: "candy",
  },

  {
    id: 3,
    title: "Islamic Gifts",

    description:
      "Elegant prayer mats, pearl tasbihs and meaningful gifts for every special occasion.",

    image: islamicImage,

    alt: "Blush velvet prayer mat and pearl tasbih",

    category: "islamic",
  },
];

function Collections() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="collections" id="products">

      <div className="container">

        <motion.div
          className="collection-heading"

          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 40 }
          }

          whileInView={{
            opacity: 1,
            y: 0,
          }}

          viewport={{ once: true }}

          transition={{
            duration: reduceMotion ? 0 : 0.8,
          }}
        >
          <span>Curated Aisles</span>

          <h2>Shop by Collection</h2>

        </motion.div>

        <div className="collection-grid">

          {collections.map((collection, index) => (
            <CollectionCard
              key={collection.id}
              collection={collection}
              index={index}
            />
          ))}

        </div>

      </div>

    </section>
  );
}

export default Collections;