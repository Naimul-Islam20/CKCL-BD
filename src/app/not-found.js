"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiHome, FiArrowLeft } from "react-icons/fi";
import { RESERVE_SECTIONS } from "@/lib/scrollToSection";

const EASE = [0.16, 1, 0.3, 1];

const floatingPins = [
  { left: "8%", top: "18%", delay: 0, rotate: -12 },
  { left: "82%", top: "22%", delay: 0.4, rotate: 18 },
  { left: "14%", top: "72%", delay: 0.8, rotate: 8 },
  { left: "78%", top: "68%", delay: 1.2, rotate: -20 },
];

function BowlingPin({ className = "" }) {
  return (
    <svg
      viewBox="0 0 48 120"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <ellipse cx="24" cy="108" rx="14" ry="6" fill="currentColor" opacity="0.15" />
      <path
        d="M24 8c-8 0-14 6-14 14v22c0 6 4 10 8 12v48c0 4 3 8 6 8s6-4 6-8V56c4-2 8-6 8-12V22c0-8-6-14-14-14z"
        fill="currentColor"
        opacity="0.9"
      />
      <path
        d="M14 30c0-6 4-10 10-10s10 4 10 10"
        stroke="currentColor"
        strokeWidth="3"
        opacity="0.35"
      />
      <rect x="10" y="38" width="28" height="10" rx="2" fill="#f61703" opacity="0.85" />
    </svg>
  );
}

export default function NotFound() {
  return (
    <main className="relative min-h-[calc(100dvh-8rem)] overflow-hidden bg-black text-white md:min-h-[calc(100dvh-10rem)]">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="pointer-events-none absolute -left-32 top-1/4 h-[420px] w-[420px] rounded-full bg-primary/25 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 bottom-1/4 h-[360px] w-[360px] rounded-full bg-primary/15 blur-[100px]" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

      {floatingPins.map((pin) => (
        <motion.div
          key={`${pin.left}-${pin.top}`}
          className="pointer-events-none absolute hidden text-white/20 lg:block"
          style={{ left: pin.left, top: pin.top }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: pin.delay, ease: EASE }}
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 4 + pin.delay, repeat: Infinity, ease: "easeInOut" }}
            style={{ rotate: pin.rotate }}
          >
            <BowlingPin className="h-24 w-10" />
          </motion.div>
        </motion.div>
      ))}

      <div className="maaleen-container relative z-10 flex min-h-[calc(100dvh-8rem)] flex-col items-center justify-center py-16 text-center md:min-h-[calc(100dvh-10rem)] md:py-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-8"
        >
          <Image
            src="/KingPin-Logo-White.png"
            alt="Kingpin"
            width={200}
            height={65}
            className="mx-auto h-12 w-auto opacity-90 sm:h-14"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1, ease: EASE }}
          className="relative"
        >
          <p
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none text-[clamp(7rem,28vw,14rem)] font-black leading-none tracking-tighter text-white/[0.04]"
            aria-hidden
          >
            404
          </p>
          <h1 className="relative flex items-center justify-center gap-1 sm:gap-2">
            <span className="bg-gradient-to-b from-white to-white/70 bg-clip-text text-[clamp(5rem,22vw,11rem)] font-black leading-none tracking-tighter text-transparent">
              4
            </span>
            <span className="relative inline-flex items-center justify-center">
              <motion.span
                animate={{ rotate: [0, -8, 8, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="inline-block text-primary"
              >
                <BowlingPin className="h-[clamp(4rem,18vw,9rem)] w-[clamp(1.6rem,7vw,3.6rem)]" />
              </motion.span>
            </span>
            <span className="bg-gradient-to-b from-white to-white/70 bg-clip-text text-[clamp(5rem,22vw,11rem)] font-black leading-none tracking-tighter text-transparent">
              4
            </span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
          className="mt-6 max-w-xl"
        >
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-primary sm:text-sm">
            Lane not found
          </p>
          <h2 className="mt-3 text-2xl font-bold uppercase tracking-wide text-white sm:text-3xl md:text-4xl">
            This page rolled a gutter ball
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/60 sm:text-base">
            The link may be broken, removed, or never existed. Head back to the playground and
            keep the fun rolling.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
          className="mt-10 flex w-full max-w-md flex-col gap-3 sm:flex-row sm:justify-center"
        >
          <Link
            href="/"
            className="btn-primary inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-xl px-6 text-sm font-bold uppercase tracking-widest sm:flex-initial"
          >
            <FiHome className="text-base" />
            Back to Home
          </Link>
          <Link
            href={`/#${RESERVE_SECTIONS.privateDining}`}
            className="btn-secondary inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-xl border border-white/20 px-6 text-sm font-bold uppercase tracking-widest sm:flex-initial"
          >
            <FiArrowLeft className="text-base" />
            Reserve Now
          </Link>
        </motion.div>

      </div>
    </main>
  );
}
