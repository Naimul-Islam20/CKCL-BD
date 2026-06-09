"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import {
  NEWS_EVENT_SLIDES,
  NOTICES,
  NOTICES_PREVIEW_COUNT,
  NOTICES_VIEW_ALL_HREF,
} from "@/data/newsEvents";
import {
  ScrollReveal,
  ScrollRevealStagger,
  ScrollRevealItem,
  RevealFromLeft,
  RevealFromRight,
  REVEAL_EASE,
} from "@/components/ui/scroll-reveal";

export default function NewsEvents() {
  const [slideIndex, setSlideIndex] = useState(0);
  const total = NEWS_EVENT_SLIDES.length;
  const current = NEWS_EVENT_SLIDES[slideIndex];
  const previewNotices = NOTICES.slice(0, NOTICES_PREVIEW_COUNT);

  const changeSlide = useCallback(
    (index) => setSlideIndex((index + total) % total),
    [total],
  );

  return (
    <section
      id="news-events"
      className="scroll-mt-24 bg-[#fafafa] py-14 md:py-20"
    >
      <div className="maaleen-container">
        <ScrollReveal y={28}>
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                Stay Informed
              </p>
              <h2 className="mt-2 text-3xl font-bold text-black md:text-4xl">
                News & Notices
              </h2>
            </div>
            <Link
              href={NOTICES_VIEW_ALL_HREF}
              className="inline-flex items-center gap-2 text-sm font-medium text-black/60 transition-colors hover:text-primary"
            >
              View all notices
              <FiArrowRight className="text-primary" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid gap-6 lg:grid-cols-5 lg:gap-0 lg:overflow-hidden lg:rounded-2xl lg:border lg:border-black/8 lg:bg-white">
          <RevealFromLeft className="relative flex flex-col overflow-hidden rounded-2xl lg:col-span-3 lg:h-full lg:rounded-none">
            <div className="relative aspect-[4/3] w-full lg:min-h-0 lg:flex-1 lg:aspect-auto">
              <Link href={current.href} className="block h-full">
                <div className="relative h-full min-h-[240px] w-full">
                  <AnimatePresence initial={false}>
                    <motion.div
                      key={current.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5, ease: REVEAL_EASE }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={current.image}
                        alt={current.alt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 60vw"
                        priority
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </Link>

              <button
                type="button"
                onClick={() => changeSlide(slideIndex - 1)}
                aria-label="Previous"
                className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-sm transition-colors hover:border-primary hover:bg-primary sm:left-4 sm:h-10 sm:w-10"
              >
                <FiChevronLeft />
              </button>
              <button
                type="button"
                onClick={() => changeSlide(slideIndex + 1)}
                aria-label="Next"
                className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-sm transition-colors hover:border-primary hover:bg-primary sm:right-4 sm:h-10 sm:w-10"
              >
                <FiChevronRight />
              </button>
            </div>

            <div className="flex shrink-0 items-center justify-between gap-4 bg-black px-5 py-4 sm:px-6 sm:py-5">
              <Link href={current.href} className="min-w-0 pr-4">
                <AnimatePresence initial={false} mode="wait">
                  <motion.h3
                    key={current.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.35, ease: REVEAL_EASE }}
                    className="max-w-md text-left text-lg font-semibold leading-snug text-white sm:max-w-lg sm:text-2xl"
                  >
                    {current.alt}
                  </motion.h3>
                </AnimatePresence>
              </Link>

              <div className="hidden shrink-0 items-center gap-2 sm:flex">
                {NEWS_EVENT_SLIDES.map((slide, index) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => changeSlide(index)}
                    aria-label={`Show ${slide.alt}`}
                    className={`h-1.5 rounded-full transition-all ${
                      index === slideIndex
                        ? "w-8 bg-primary"
                        : "w-3 bg-white/40"
                    }`}
                  />
                ))}
              </div>
            </div>
          </RevealFromLeft>

          <RevealFromRight
            className="flex flex-col rounded-2xl border border-black/8 bg-white lg:col-span-2 lg:rounded-none lg:border-0 lg:border-l lg:border-black/8"
            delay={0.18}
          >
            <div className="border-b border-black/6 px-5 py-4 sm:px-6">
              <h3 className="text-sm font-semibold text-black">Notice Board</h3>
            </div>

            <ScrollRevealStagger
              className="divide-y divide-black/6"
              amount={0.05}
            >
              {previewNotices.map((notice) => {
                const [day, month] = notice.date
                  .replace(",", "")
                  .split(" ")
                  .slice(0, 2);
                return (
                  <ScrollRevealItem key={notice.id} y={16} x={12}>
                    <Link
                      href={notice.href}
                      className="group flex gap-4 px-5 py-4 transition-colors hover:bg-primary/[0.03] sm:px-6"
                    >
                      <div className="flex w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-primary/8 py-2 text-center">
                        <span className="text-[9px] font-bold uppercase text-primary/70">
                          {month?.slice(0, 3)}
                        </span>
                        <span className="text-lg font-bold leading-none text-primary">
                          {day}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1 py-0.5">
                        <p className="line-clamp-2 text-sm font-medium leading-snug text-black/80 group-hover:text-primary">
                          {notice.title}
                        </p>
                        <p className="mt-1 text-[11px] text-black/40">
                          {notice.date}
                        </p>
                      </div>
                    </Link>
                  </ScrollRevealItem>
                );
              })}
            </ScrollRevealStagger>

            <ScrollReveal delay={0.35}>
              <Link
                href={NOTICES_VIEW_ALL_HREF}
                className="mt-auto flex items-center justify-center gap-2 border-t border-black/6 px-5 py-4 text-xs font-semibold uppercase tracking-wider text-black/60 transition-colors hover:bg-primary hover:text-white sm:px-6"
              >
                All Notices
                <FiArrowRight />
              </Link>
            </ScrollReveal>
          </RevealFromRight>
        </div>
      </div>
    </section>
  );
}
