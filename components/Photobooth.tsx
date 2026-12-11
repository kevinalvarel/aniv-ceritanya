"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import Flowers from "@/components/Flowers";
import {
  AnimatePresence,
  motion,
  useAnimate,
  useReducedMotion,
  type Variants,
} from "motion/react";

const MotionLink = motion.create(Link);

const buttonClass =
  "inline-grid h-14 place-items-center rounded-2xl bg-rose-600 px-10 text-lg font-bold text-white shadow-[0_4px_0_#9f1239] outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-rose-600 disabled:cursor-wait disabled:opacity-70 [@media(hover:hover)_and_(pointer:fine)]:enabled:hover:bg-rose-700 [@media(hover:hover)_and_(pointer:fine)]:[&[href]]:hover:bg-rose-700";

// Put photo files in /public/photos and list them here, e.g. "/photos/1.jpg".
// Each shutter press shows the next one, looping back to the start.
const PHOTOS: string[] = ["/images/hasil-polaroid.jpg"];

const EJECT_DELAY = 0.25;
const EJECT_DURATION = 1.6;

// The card starts hidden behind the camera body and slides up out of the top
// slot, like a real Instax. Easing is near-linear in the middle to feel
// motor-driven, then slows as the card comes free.
const card: Variants = {
  hidden: { y: "0%", rotate: 0 },
  out: {
    y: "-90%",
    rotate: [0, 0, -2],
    transition: {
      y: {
        delay: EJECT_DELAY,
        duration: EJECT_DURATION,
        ease: [0.4, 0, 0.2, 1],
      },
      rotate: {
        delay: EJECT_DELAY,
        duration: EJECT_DURATION + 0.3,
        times: [0, 0.8, 1],
      },
    },
  },
  // The previous print slides away when a new one is taken.
  gone: {
    x: "130%",
    rotate: 16,
    opacity: 0,
    transition: { duration: 0.45, ease: [0.4, 0, 1, 1] },
  },
};
const cardReduced: Variants = {
  hidden: { y: "-90%", opacity: 0 },
  out: { y: "-90%", opacity: 1, transition: { duration: 0.3 } },
  gone: { opacity: 0, transition: { duration: 0.2 } },
};

// Instax prints start pale and grey, then the image develops in.
const develop: Variants = {
  hidden: { filter: "brightness(1.7) contrast(0.35) saturate(0)" },
  out: {
    filter: "brightness(1) contrast(1) saturate(1)",
    transition: { delay: EJECT_DELAY + EJECT_DURATION * 0.6, duration: 2.5 },
  },
};

export default function Photobooth() {
  const reduce = useReducedMotion();
  const [shot, setShot] = useState(0);
  const [busy, setBusy] = useState(false);
  const [cameraRef, animate] = useAnimate<HTMLDivElement>();
  const [flashRef, animateFlash] = useAnimate<HTMLDivElement>();

  const done = shot > 0 && !busy;
  const press = reduce ? undefined : { scale: 0.94, y: 3 };
  const spring = { type: "spring", duration: 0.3, bounce: 0.45 } as const;
  const photo = PHOTOS.length ? PHOTOS[(shot - 1) % PHOTOS.length] : null;

  const takePhoto = () => {
    if (busy) return;
    setBusy(true);
    setShot((s) => s + 1);
    if (reduce) return;
    // A small press on the camera and a quick flash confirm the shutter fired.
    animate(
      cameraRef.current,
      { scale: [1, 0.96, 1.02, 1] },
      { duration: 0.35 },
    );
    animateFlash(
      flashRef.current,
      { opacity: [0, 0.6, 0] },
      { duration: 0.35, times: [0, 0.15, 1] },
    );
  };

  return (
    <div
      className="flex flex-col items-center gap-6"
      style={{ "--w": "min(78vw, 40dvh, 380px)" } as CSSProperties}
    >
      <div
        className="pointer-events-none fixed inset-0 z-50 bg-white opacity-0"
        ref={flashRef}
        aria-hidden="true"
      />

      {/* Top padding reserves the space the print slides into. */}
      <div className="w-[var(--w)] pt-[calc(var(--w)*0.56)]">
        <div className="relative aspect-square w-full">
          <AnimatePresence>
            {shot > 0 && (
              <motion.div
                key={shot}
                className="absolute top-[13%] left-[27%] z-0 flex aspect-[54/86] w-[46%] flex-col rounded-[3px] bg-[#fdfaf7] p-[6%] pb-[22%] shadow-[0_6px_16px_-6px_rgba(90,30,50,0.35)]"
                variants={reduce ? cardReduced : card}
                initial="hidden"
                animate="out"
                exit="gone"
                onAnimationComplete={(name) => name === "out" && setBusy(false)}
              >
                <motion.div
                  className="relative flex-1 overflow-hidden bg-rose-200"
                  variants={reduce ? undefined : develop}
                >
                  {photo ? (
                    <Image
                      src={photo}
                      alt={`Foto ${shot}`}
                      fill
                      sizes="180px"
                      className="object-cover"
                    />
                  ) : (
                    <span className="absolute inset-0 grid place-items-center p-2 text-center text-xs font-medium text-rose-800">
                      Foto belum ditambahkan
                    </span>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {done && <Flowers />}

          <div ref={cameraRef} className="relative z-10 size-full">
            <Image
              src="/icons/polaroid.png"
              alt="Kamera instax pink"
              fill
              sizes="(max-width: 640px) 78vw, 380px"
              loading="eager"
              fetchPriority="high"
              className="object-contain select-none"
              draggable={false}
            />
          </div>
        </div>
      </div>

      {/* After the print is out, the shutter becomes the way forward. */}
      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <MotionLink
            key="next"
            href="/main/gallery"
            className={buttonClass}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            whileTap={press}
            transition={spring}
          >
            Lanjut
          </MotionLink>
        ) : (
          <motion.button
            key="shutter"
            type="button"
            onClick={takePhoto}
            disabled={busy}
            className={buttonClass}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.6 }}
            whileTap={busy ? undefined : press}
            transition={spring}
          >
            {busy ? "Mencetak..." : "Jepret"}
          </motion.button>
        )}
      </AnimatePresence>

      <span className="sr-only" aria-live="polite">
        {shot > 0 && !busy ? `Foto ke-${shot} sudah keluar` : ""}
      </span>
    </div>
  );
}
