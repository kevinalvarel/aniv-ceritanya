"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";

// Flowers placed around the print, in % of the camera box. Negative `top`
// sits in the space above the camera, where the print comes out.
const FLOWERS = [
  { left: 12, top: -50, size: 16, rotate: 20, petal: "#f9a8d4", center: "#fef3c7" },
  { left: 68, top: -58, size: 10, rotate: -15, petal: "#fbcfe8", center: "#f472b6" },
  { left: 75, top: -36, size: 13, rotate: 40, petal: "#fda4af", center: "#fef3c7" },
  { left: 6, top: -16, size: 12, rotate: -30, petal: "#fbcfe8", center: "#f472b6" },
  { left: 78, top: -10, size: 18, rotate: 10, petal: "#f9a8d4", center: "#fef3c7" },
  { left: 20, top: 3, size: 9, rotate: 55, petal: "#fda4af", center: "#fef3c7" },
];

const PETALS = [0, 72, 144, 216, 288];

// Each flower pops open once the print is out, petals unfolding in turn.
// It marks the moment as done. Plays once, no loop.
const flower: Variants = {
  hidden: { scale: 0, rotate: -90, opacity: 0 },
  shown: (r: number) => ({
    scale: 1,
    rotate: r,
    opacity: 1,
    transition: {
      type: "spring",
      duration: 0.6,
      bounce: 0.5,
      staggerChildren: 0.04,
    },
  }),
};
const petal: Variants = {
  hidden: { scale: 0 },
  shown: { scale: 1, transition: { type: "spring", duration: 0.4, bounce: 0.4 } },
};
const fade: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: 0.3 } },
};

export default function Flowers() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20"
      initial="hidden"
      animate="shown"
      transition={{ staggerChildren: 0.09 }}
    >
      {FLOWERS.map((f, i) => (
        <motion.svg
          key={i}
          viewBox="-50 -50 100 100"
          className="absolute overflow-visible"
          style={{ left: `${f.left}%`, top: `${f.top}%`, width: `${f.size}%` }}
          variants={reduce ? fade : flower}
          custom={f.rotate}
        >
          {PETALS.map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <motion.ellipse
                cx="0"
                cy="-24"
                rx="15"
                ry="24"
                fill={f.petal}
                stroke="#ec4899"
                strokeOpacity="0.35"
                strokeWidth="2"
                style={{ originX: "50%", originY: "100%" }}
                variants={reduce ? undefined : petal}
              />
            </g>
          ))}
          <circle r="11" fill={f.center} stroke="#ec4899" strokeOpacity="0.3" strokeWidth="2" />
        </motion.svg>
      ))}
    </motion.div>
  );
}

