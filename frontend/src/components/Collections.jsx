import { motion, useReducedMotion } from "motion/react";

import { Candy, Gift, CookingPot } from "lucide-react";

import "../styles/Collections.css";

const collections = [
  {
    id: 1,
    title: "Chocolate Items",
    description:
      "Discover rich truffles, premium pralines and handcrafted chocolates.",
    icon: CookingPot,
  },

  {
    id: 2,
    title: "Candy & Confections",
    description:
      "Explore Turkish delights, colourful candies and traditional sweets.",
    icon: Candy,
  },

  {
    id: 3,
    title: "Islamic Gifts",
    description:
      "Discover elegant prayer mats, pearl tasbihs and meaningful gifts.",
    icon: Gift,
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
              : { opacity: 0, y: 50 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span>Curated Aisles</span>

          <h2>Shop by Collection</h2>
        </motion.div>

        <div className="collection-grid">

          {collections.map((collection, index) => {
            const Icon = collection.icon;

            return (
              <motion.article
                key={collection.id}
                className="collection-card"

                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 60 }
                }

                whileInView={{
                  opacity: 1,
                  y: 0,
                }}

                viewport={{
                  once: true,
                  amount: 0.2,
                }}

                transition={{
                  duration: reduceMotion ? 0 : 0.7,
                  delay: reduceMotion ? 0 : index * 0.2,
                }}
              >
                <div className="collection-icon">
                  <Icon size={48} />
                </div>

                <h3>{collection.title}</h3>

                <p>{collection.description}</p>

              </motion.article>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default Collections;