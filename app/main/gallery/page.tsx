"use client";

import type { ReactNode } from "react";

import { WindowGrid } from "@/components/WindowsGrid";
import MainBackground from "@/components/shaders/MainBackground";

const settings = {
  start: 0.26,
  duration: 1.4,
};

/* The demo's Google Fonts. In a Next.js app, use next/font/google instead. */
if (
  typeof document !== "undefined" &&
  !document.getElementById("window-grid-fonts")
) {
  const style = document.createElement("style");
  style.id = "window-grid-fonts";
  style.textContent =
    "@import url('https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@300..800&display=swap'); .rh-host-grotesk { font-family: 'Host Grotesk', sans-serif; }";
  document.head.appendChild(style);
}

const sans = {
  className: "rh-host-grotesk",
  style: { fontFamily: "'Host Grotesk', sans-serif" },
};

const PHOTO = "/images/hasil-polaroid.jpg";
const ALT = "Foto selfie kita berdua, kepalamu bersandar di bahuku";

const captions = [
  "Senyum yang selalu aku cari di tengah keramaian.",
  "Tempat paling tenang ternyata di sebelahmu.",
  "Perjalanan sejauh apa pun terasa dekat kalau bareng kamu.",
  "Kepala di bahu, hati di rumah.",
  "Hari biasa yang jadi istimewa karena ada kamu.",
  "Aku suka kita yang sederhana begini.",
  "Satu foto, seribu alasan untuk bersyukur.",
  "Masih jatuh cinta sama orang yang sama.",
  "Dan aku mau terus mengisi halaman ini, bareng kamu.",
];

/** A gentle entrance: rises and fades in, a beat after `delay` seconds. */
function Rise({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div
      className={className}
      style={{
        animation: `rh-rise 1.1s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s both`,
      }}
    >
      <style>{`@keyframes rh-rise { from { opacity: 0; transform: translateY(28px); } } @media (prefers-reduced-motion: reduce) { @keyframes rh-rise { from { opacity: 0; } } }`}</style>
      {children}
    </div>
  );
}

function GalleryContent(props: Partial<typeof settings> = {}) {
  const v = { ...settings, ...props };
  const items = captions.map((title) => ({ src: PHOTO, alt: ALT, title }));
  return (
    <main
      className={`${sans.className} min-h-svh w-full px-[0.8vw] text-rose-950`}
    >
      <header className="flex min-h-[48svh] items-end px-[3.2vw] pt-[16vh] pb-[8vh]">
        <Rise>
          <h1 className="text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] font-medium tracking-[-0.035em]">
            Cerita kita.{" "}
            <span className="text-rose-800">
              Tersimpan di sini, satu per satu.
            </span>
          </h1>
        </Rise>
      </header>
      <WindowGrid
        items={items}
        start={Number(v.start)}
        duration={Number(v.duration)}
      />
      <footer className="px-[3.2vw] pt-[24vh] pb-[20vh]">
        <Rise>
          <p className="max-w-[22ch] text-[clamp(1.75rem,4vw,3.5rem)] leading-[1.05] font-medium tracking-[-0.03em]">
            Terima kasih sudah jadi rumah paling nyaman.{" "}
            <span className="text-rose-800">Selamat hari jadi, sayang.</span>
          </p>
        </Rise>
      </footer>
    </main>
  );
}

export default function GalleryPage(props: Partial<typeof settings> = {}) {
  return (
    <div className="relative isolate min-h-svh w-full">
      <MainBackground />
      <GalleryContent {...props} />
    </div>
  );
}
