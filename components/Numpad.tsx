"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface NumpadProps {
  onDigit: (digit: string) => void;
  onDelete: () => void;
  disabled?: boolean;
  className?: string;
}

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

const PRESS = { scale: 0.92, y: 2 };
const SPRING = { type: "spring", duration: 0.3, bounce: 0.45 } as const;

const keyClass =
  "h-14 select-none rounded-2xl bg-pink-200 text-xl font-bold tabular-nums text-rose-700 shadow-[0_3px_0_#f9a8d4] touch-manipulation [-webkit-tap-highlight-color:transparent] outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 focus-visible:ring-offset-pink-100 disabled:cursor-not-allowed disabled:opacity-50 [@media(hover:hover)_and_(pointer:fine)]:enabled:hover:bg-pink-300";

const Numpad: React.FC<NumpadProps> = ({
  onDigit,
  onDelete,
  disabled = false,
  className = "",
}) => {
  const reduce = useReducedMotion();
  const tap = reduce || disabled ? undefined : PRESS;

  return (
    <div
      role="group"
      aria-label="Numeric keypad"
      className={`grid w-fit grid-cols-3 gap-2 ${className}`}
    >
      {KEYS.map((k) => (
        <motion.button
          key={k}
          type="button"
          className={`${keyClass} w-16`}
          disabled={disabled}
          whileTap={tap}
          transition={SPRING}
          onClick={() => onDigit(k)}
        >
          {k}
        </motion.button>
      ))}
      <span aria-hidden="true" />
      <motion.button
        type="button"
        className={`${keyClass} w-16`}
        disabled={disabled}
        whileTap={tap}
        transition={SPRING}
        onClick={() => onDigit("0")}
      >
        0
      </motion.button>
      <motion.button
        type="button"
        className={`${keyClass} w-16 text-sm font-medium`}
        disabled={disabled}
        whileTap={tap}
        transition={SPRING}
        onClick={onDelete}
        aria-label="Delete last digit"
      >
        Hapus
      </motion.button>
    </div>
  );
};

export default Numpad;
