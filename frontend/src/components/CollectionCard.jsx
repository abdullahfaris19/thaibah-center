import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";

import { Link } from "react-router";

function CollectionCard({ collection, index }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const reduceMotion = useReducedMotion();

  const smoothX = useSpring(mouseX, {
    stiffness: 150,
    damping: 20,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 150,
    damping: 20,
  });

  const rotateX = useTransform(
    smoothY,
    [-0.5, 0.5],
    [7, -7]
  );

  const rotateY = useTransform(
    smoothX,
    [-0.5, 0.5],
    [-7, 7]
  );

  function handleMouseMove(event) {
    if (reduceMotion || event.pointerType !== "mouse") {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();

    const x =
      (event.clientX - rect.left) / rect.width - 0.5;

    const y =
      (event.clientY - rect.top) / rect.height - 0.5;

    mouseX.set(x);
    mouseY.set(y);
  }

  function resetCard() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <motion.div
      className="card-perspective"

      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: 60,
            }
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
        duration: reduceMotion ? 0 : 0.8,
        delay: reduceMotion ? 0 : index * 0.15,
        ease: "easeOut",
      }}

      onPointerMove={handleMouseMove}
      onPointerLeave={resetCard}
      onPointerCancel={resetCard}
    >
      <motion.article
        className="collection-card"

        style={{
          rotateX: reduceMotion ? 0 : rotateX,
          rotateY: reduceMotion ? 0 : rotateY,
        }}
      >
        {/* Collection image */}

        <div className="collection-image">
          <img
            src={collection.image}
            alt={collection.alt}
            loading="lazy"
            decoding="async"
            width="900"
            height="675"
          />
        </div>

        {/* Collection information */}

        <div className="collection-content">
  <h3>{collection.title}</h3>

  <p>{collection.description}</p>

  <Link
    to={`/products?category=${collection.category}`}
    className="collection-link"
    aria-label={`Browse ${collection.title}`}
  >
    Browse Collection
  </Link>
</div>

      </motion.article>
    </motion.div>
  );
}

export default CollectionCard;