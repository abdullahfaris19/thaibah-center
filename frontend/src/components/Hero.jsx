import useHeroScroll from "../hooks/useHeroScroll";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";

import { Gift, ShoppingBag } from "lucide-react";

import hamper from "../assets/images/hamper.webp";

import "../styles/Hero.css";

import FloatingElements from "./FloatingElements";


function Hero() {
    const heroRef = useHeroScroll();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const reduceMotion = useReducedMotion();

  const springX = useSpring(mouseX, {
    stiffness: 100,
    damping: 20,
  });

  const springY = useSpring(mouseY, {
    stiffness: 100,
    damping: 20,
  });

  const rotateX = useTransform(
    springY,
    [-0.5, 0.5],
    [12, -12]
  );

  const rotateY = useTransform(
    springX,
    [-0.5, 0.5],
    [-12, 12]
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

  function resetPosition() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <section
  className="hero"
  id="home"
  ref={heroRef}
>

      {/* Background decoration */}

      <div className="hero-glow"></div>

      <div className="container hero-container">

        {/* Left side content */}

        <div className="hero-content">

          <motion.span
            className="hero-label"
            initial={reduceMotion ? false : {
              opacity: 0,
              y: 20,
            }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Artisanal Sweets & Islamic Gifting
          </motion.span>

          <motion.h1
            initial={reduceMotion ? false : {
              opacity: 0,
              y: 50,
            }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.2,
              ease: "easeOut",
            }}
          >
            Sweet Moments,
            <br />
            Crafted with
            <br />
            <em>Grace.</em>
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : {
              opacity: 0,
              y: 30,
            }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.5,
            }}
          >
            Discover handcrafted chocolates, delicate
            confections and thoughtful Islamic gifts
            curated for life's most beautiful moments.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={reduceMotion ? false : {
              opacity: 0,
              y: 20,
            }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.7,
            }}
          >

            <motion.a
              href="#products"
              className="primary-btn"
              whileHover={reduceMotion ? {} : {
                scale: 1.05,
              }}
              whileTap={reduceMotion ? {} : {
                scale: 0.95,
              }}
            >
              <ShoppingBag size={19} />
              Explore Collections
            </motion.a>

            <motion.a
              href="#services"
              className="secondary-btn"
              whileHover={reduceMotion ? {} : {
                scale: 1.05,
              }}
              whileTap={reduceMotion ? {} : {
                scale: 0.95,
              }}
            >
              <Gift size={19} />
              Custom Gift Hampers
            </motion.a>

          </motion.div>

        </div>

        {/* Right side product animation */}

        <div
          className="hero-visual"
          onPointerMove={handleMouseMove}
          onPointerLeave={resetPosition}
          onPointerCancel={resetPosition}
        >

          <div className="product-glow"></div>

          <FloatingElements
  mouseX={springX}
  mouseY={springY}
/>

          <motion.div
            className="hamper-wrapper"
            initial={reduceMotion ? false : {
              opacity: 0,
              scale: 0.7,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 1.3,
              ease: "easeOut",
            }}
            style={{
              rotateX: reduceMotion ? 0 : rotateX,
              rotateY: reduceMotion ? 0 : rotateY,
            }}
          >

            <motion.img
              src={hamper}
              alt="Thaibah Center chocolate and Islamic gift hamper"
              className="hamper-image"
              fetchPriority="high"
              animate={
                reduceMotion
                  ? { y: 0 }
                  : { y: [0, -18, 0] }
              }
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

          </motion.div>

          <div className="product-shadow"></div>

        </div>

      </div>

    </section>
  );
}

export default Hero;