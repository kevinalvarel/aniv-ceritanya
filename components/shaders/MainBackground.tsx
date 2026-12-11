"use client";

import { motion, useReducedMotion } from "motion/react";

// Dusty-rose palette: muted on purpose so the photobooth stays the focus.
const BASE = "linear-gradient(160deg, #e9c6d0 0%, #dcaab9 55%, #cf97a9 100%)";

// Soft light pools drifting slowly. Long durations (20s+) keep the motion
// at the edge of notice: it gives the page warmth without pulling the eye.
const BLOBS = [
  {
    color: "rgba(246, 214, 223, 0.75)",
    size: "70vmax",
    at: { top: "-20%", left: "-15%" },
    path: { x: ["0vw", "12vw", "4vw", "0vw"], y: ["0vh", "8vh", "16vh", "0vh"] },
    duration: 26,
  },
  {
    color: "rgba(196, 120, 146, 0.45)",
    size: "60vmax",
    at: { top: "35%", left: "55%" },
    path: { x: ["0vw", "-14vw", "-6vw", "0vw"], y: ["0vh", "-10vh", "6vh", "0vh"] },
    duration: 32,
  },
  {
    color: "rgba(232, 170, 190, 0.55)",
    size: "55vmax",
    at: { top: "55%", left: "-10%" },
    path: { x: ["0vw", "10vw", "18vw", "0vw"], y: ["0vh", "-12vh", "-4vh", "0vh"] },
    duration: 38,
  },
];

export default function MainBackground() {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ background: BASE }}
    >
      {BLOBS.map((b, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full will-change-transform"
          style={{
            ...b.at,
            width: b.size,
            height: b.size,
            background: `radial-gradient(circle, ${b.color} 0%, transparent 65%)`,
          }}
          initial={{ opacity: 0 }}
          animate={
            reduce
              ? { opacity: 1 }
              : { opacity: 1, x: b.path.x, y: b.path.y }
          }
          transition={{
            opacity: { duration: 1.2 },
            x: { duration: b.duration, repeat: Infinity, ease: "easeInOut" },
            y: { duration: b.duration, repeat: Infinity, ease: "easeInOut" },
          }}
        />
      ))}
    </div>
  );
}
