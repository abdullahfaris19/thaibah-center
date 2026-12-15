import {
  motion,
  useTransform,
  useReducedMotion,
} from "motion/react";

import chocolate from "../assets/images/chocolate.webp";
import petal from "../assets/images/petal.webp";

import "../styles/FloatingElements.css";

// Floating object details

const elements = [
  {
    id: 1,
    image: chocolate,
    top: "10%",
    left: "0%",
    size: 80,
    rotation: -25,
    duration: 6,
    depth: 35,
    layer: 3,
  },
  {
    id: 2,
    image: petal,
    top: "2%",
    left: "76%",
    size: 52,
    rotation: 35,
    duration: 8,
    depth: -25,
    layer: 1,
  },
  {
    id: 3,
    image: chocolate,
    top: "32%",
    left: "91%",
    size: 65,
    rotation: 25,
    duration: 7,
    depth: 45,
    layer: 3,
  },
  {
    id: 4,
    image: petal,
    top: "65%",
    left: "0%",
    size: 55,
    rotation: -40,
    duration: 9,
    depth: 30,
    layer: 3,
  },
 {
  id: 5,
  image: chocolate,
  top: "82%",
  left: "5%",
  size: 55,
  rotation: 15,
  duration: 8,
  depth: 25,
  layer: 3,
},
  {
    id: 6,
    image: petal,
    top: "82%",
    left: "88%",
    size: 65,
    rotation: 60,
    duration: 7,
    depth: 40,
    layer: 3,
  },
  {
    id: 7,
    image: petal,
    top: "28%",
    left: "8%",
    size: 35,
    rotation: -20,
    duration: 10,
    depth: -20,
    layer: 1,
  },
];

// Individual floating object

function FloatingItem({ item, mouseX, mouseY }) {
  const reduceMotion = useReducedMotion();

  const moveX = useTransform(
    mouseX,
    [-0.5, 0.5],
    [-item.depth, item.depth]
  );

  const moveY = useTransform(
    mouseY,
    [-0.5, 0.5],
    [-item.depth, item.depth]
  );

  return (
    <motion.div
      className="floating-item"
      aria-hidden="true"
      style={{
        top: item.top,
        left: item.left,
        "--item-size": `${item.size}px`,
        zIndex: item.layer,
        x: reduceMotion ? 0 : moveX,
        y: reduceMotion ? 0 : moveY,
      }}
    >

      <motion.img
        src={item.image}
        alt=""
        draggable={false}

        initial={
          reduceMotion
            ? false
            : {
                opacity: 0,
                scale: 0.5,
              }
        }

        animate={
          reduceMotion
            ? {
                opacity: 1,
                scale: 1,
                rotate: item.rotation,
                y: 0,
                x: 0,
              }
            : {
                opacity: 1,
                scale: 1,

                y: [0, -20, 5, 0],

                x: [0, 8, -6, 0],

                rotate: [
                  item.rotation,
                  item.rotation + 15,
                  item.rotation - 10,
                  item.rotation,
                ],
              }
        }

        transition={
          reduceMotion
            ? { duration: 0 }
            : {
                opacity: {
                  duration: 1,
                  delay: item.id * 0.15,
                },

                scale: {
                  duration: 1,
                  delay: item.id * 0.15,
                },

                y: {
                  duration: item.duration,
                  repeat: Infinity,
                  ease: "easeInOut",
                },

                x: {
                  duration: item.duration + 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                },

                rotate: {
                  duration: item.duration + 1,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }
        }
      />

    </motion.div>
  );
}

// Main component

function FloatingElements({ mouseX, mouseY }) {
  return (
    <>
      {elements.map((item) => (
        <FloatingItem
          key={item.id}
          item={item}
          mouseX={mouseX}
          mouseY={mouseY}
        />
      ))}
    </>
  );
}

export default FloatingElements;