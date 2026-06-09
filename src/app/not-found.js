"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiHome, FiArrowRight } from "react-icons/fi";
import ClubLogo from "@/components/ui/club-logo";
import { REVEAL_EASE } from "@/components/ui/scroll-reveal";

const QUICK_LINKS = [
  { label: "Facilities", href: "/facilities" },
  { label: "Membership", href: "/membership" },
  { label: "Contact", href: "/contact-us" },
];

export default function NotFound() {
  return (
    <main className="relative min-h-[calc(100dvh-8rem)] overflow-hidden bg-[#fafafa] md:min-h-[calc(100dvh-10rem)]">
      <div className="h-1 w-full bg-primary" />

      <div className="pointer-events-none absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-primary/6 blur-[100px]" />
      <div className="pointer-events-none absolute -right-16 bottom-1/4 h-64 w-64 rounded-full bg-primary/8 blur-[90px]" />

      <div className="maaleen-container relative z-10 flex min-h-[calc(100dvh-8rem)] flex-col items-center justify-center py-16 text-center md:min-h-[calc(100dvh-10rem)] md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: REVEAL_EASE }}
        >
          <ClubLogo className="mx-auto h-12 sm:h-14" />
          <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.35em] text-black/45">
            Eat · Play · Relax
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1, ease: REVEAL_EASE }}
          className="relative mt-10"
        >
          <p
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none text-[clamp(6rem,24vw,12rem)] font-black leading-none tracking-tighter text-black/4"
            aria-hidden
          >
            404
          </p>
          <h1 className="relative text-[clamp(4.5rem,20vw,9rem)] font-black leading-none tracking-tighter">
            <span className="text-black">4</span>
            <span className="text-primary">0</span>
            <span className="text-black">4</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.22, ease: REVEAL_EASE }}
          className="mt-6 max-w-lg"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            Page not found
          </p>
          <h2 className="mt-3 text-2xl font-bold text-black sm:text-3xl">
            This page doesn&apos;t exist
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-black/55 sm:text-base">
            The link may be broken or the page has been moved. Return to the
            homepage or explore club facilities below.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: REVEAL_EASE }}
          className="mt-10 flex w-full max-w-md flex-col gap-3 sm:flex-row sm:justify-center"
        >
          <Link
            href="/"
            className="btn-primary inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-xl px-6 text-sm font-semibold sm:flex-initial"
          >
            <FiHome className="text-base" />
            Back to Home
          </Link>
          <Link
            href="/contact-us"
            className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-xl border border-black/12 bg-white px-6 text-sm font-semibold text-black transition-colors hover:border-primary hover:text-primary sm:flex-initial"
          >
            Contact Us
            <FiArrowRight className="text-base" />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.48, ease: REVEAL_EASE }}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-1 gap-y-2 text-sm text-black/45"
        >
          {QUICK_LINKS.map((link, index) => (
            <span key={link.href} className="inline-flex items-center gap-1">
              {index > 0 && <span className="text-black/20">·</span>}
              <Link
                href={link.href}
                className="font-medium transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            </span>
          ))}
        </motion.div>
      </div>
    </main>
  );
}
