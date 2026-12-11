"use client";

import { useEffect, useRef } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { HeartbreakIcon } from "@hugeicons/core-free-icons";
import Image from "next/image";

export interface WrongCodeDialogProps {
  open: boolean;
  onClose: () => void;
}

const panel: Variants = {
  hidden: { opacity: 0, scale: 0.7, y: 48, rotate: -4 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    rotate: 0,
    transition: {
      type: "spring",
      duration: 0.5,
      bounce: 0.45,
      delayChildren: 0.12,
      staggerChildren: 0.07,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.85,
    y: 24,
    transition: { duration: 0.18, ease: [0.23, 1, 0.32, 1] },
  },
};
const heart: Variants = {
  hidden: { scale: 0, rotate: -30 },
  visible: {
    scale: 1,
    rotate: [0, -14, 12, -6, 0],
    transition: {
      scale: { type: "spring", duration: 0.45, bounce: 0.6 },
      rotate: { delay: 0.35, duration: 0.5 },
    },
  },
};
const item: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", duration: 0.4, bounce: 0.3 },
  },
};
const fade: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

export default function WrongCodeDialog({
  open,
  onClose,
}: WrongCodeDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const d = ref.current;
    if (open && d && !d.open) d.showModal();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="wrong-code-title"
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overscroll-contain bg-transparent p-0 backdrop:overflow-hidden backdrop:overscroll-contain backdrop:bg-transparent"
      // Esc: run the exit animation first, the dialog closes when it ends.
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      // If the browser closes it anyway (repeated Esc), keep state in sync.
      onClose={() => open && onClose()}
    >
      <AnimatePresence onExitComplete={() => ref.current?.close()}>
        {open && (
          <motion.div
            key="overlay"
            className="absolute inset-0 grid place-items-center bg-rose-950/40 p-4 backdrop-blur-sm"
            variants={fade}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.target === e.currentTarget && onClose()}
          >
            <motion.div
              className="w-full max-w-xs rounded-3xl bg-pink-50 p-8 text-center shadow-[0_24px_60px_-20px_rgba(136,19,55,0.45)]"
              variants={reduce ? fade : panel}
            >
              <motion.div
                className="flex flex-col items-center"
                animate={reduce ? undefined : { x: [0, -10, 10, -6, 6, 0] }}
                transition={{ delay: 0.3, duration: 0.4 }}
              >
                <motion.img
                  variants={reduce ? fade : item}
                  src="/icons/cat-angry.png"
                  alt="Cuking Marah"
                  height={100}
                  width={100}
                  className="my-2"
                />
                <motion.h1
                  id="wrong-code-title"
                  className="text-xl font-bold text-rose-800"
                  variants={reduce ? fade : item}
                >
                  Fix, kamu udah g cinta lagi sama aku
                </motion.h1>
                <motion.p
                  className="mt-2 text-sm text-rose-700"
                  variants={reduce ? fade : item}
                >
                  Yasudah yasudah hiks, hiks, hiks
                </motion.p>

                <motion.button
                  type="button"
                  autoFocus
                  className="mt-6 h-12 w-full rounded-2xl bg-rose-600 font-bold text-white shadow-[0_3px_0_#9f1239] outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 focus-visible:ring-offset-pink-50 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-rose-700"
                  variants={reduce ? fade : item}
                  whileTap={reduce ? undefined : { scale: 0.95, y: 2 }}
                  onClick={onClose}
                >
                  IYAA MAAF THO BB KISS KISS
                </motion.button>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </dialog>
  );
}
