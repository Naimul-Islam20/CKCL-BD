"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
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
  REVEAL_EASE,
} from "@/components/ui/scroll-reveal";
import SectionHeader from "@/components/ui/section-header";

export default function NewsEvents() {
  const [slideIndex, setSlideIndex] = useState(0);
  const total = NEWS_EVENT_SLIDES.length;
  const current = NEWS_EVENT_SLIDES[slideIndex];
  const previewNotices = NOTICES.slice(0, NOTICES_PREVIEW_COUNT);

  const changeSlide = useCallback(
    (index) => {
      setSlideIndex((index + total) % total);
    },
    [total],
  );

  return (
    <section
      id="news-events"
      className="club-section scroll-mt-24 bg-[#f4f4f4] py-12 md:py-16"
    >
      <div className="maaleen-container">
        <SectionHeader
          eyebrow="Stay Informed"
          title={
            <>
              News <span className="text-primary">&</span> Notices
            </>
          }
          align="left"
          action={
            <Link
              href={NOTICES_VIEW_ALL_HREF}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-secondary transition-colors hover:text-primary"
            >
              All Notices
              <FiArrowRight />
            </Link>
          }
        />

        <ScrollReveal y={28} scale={0.98} delay={0.2}>
          <div className="overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <ScrollReveal
                className="relative lg:col-span-7"
                x={-24}
                y={0}
                delay={0.15}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black sm:aspect-[16/9] lg:aspect-auto lg:min-h-[500px] xl:min-h-[540px]">
                  <Link href={current.href} className="block h-full w-full">
                    <Image
                      key={current.id}
                      src={current.image}
                      alt={current.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      priority
                    />
                  </Link>

                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                  <div className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                    Featured
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-white/70">
                      News & Events
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                      {current.alt}
                    </h3>
                  </div>

                  <div className="absolute right-4 top-1/2 flex -translate-y-1/2 flex-col gap-2">
                    {NEWS_EVENT_SLIDES.map((slide, index) => (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => changeSlide(index)}
                        aria-label={`Show ${slide.alt}`}
                        className={`h-2 w-2 rounded-full transition-all duration-300 ${
                          index === slideIndex
                            ? "h-6 bg-primary"
                            : "bg-white/50 hover:bg-white"
                        }`}
                      />
                    ))}
                  </div>

                  <div className="absolute bottom-5 right-5 flex gap-1 sm:bottom-6 sm:right-6">
                    <button
                      type="button"
                      onClick={() => changeSlide(slideIndex - 1)}
                      aria-label="Previous"
                      className="flex h-9 w-9 items-center justify-center bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-primary"
                    >
                      <FiChevronLeft />
                    </button>
                    <button
                      type="button"
                      onClick={() => changeSlide(slideIndex + 1)}
                      aria-label="Next"
                      className="flex h-9 w-9 items-center justify-center bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-primary"
                    >
                      <FiChevronRight />
                    </button>
                  </div>
                </div>

                <ScrollRevealStagger className="grid grid-cols-5 gap-px bg-gray-200">
                  {NEWS_EVENT_SLIDES.map((slide, index) => (
                    <ScrollRevealItem key={slide.id} y={12}>
                      <button
                        type="button"
                        onClick={() => changeSlide(index)}
                        className={`relative aspect-[4/3] w-full overflow-hidden bg-gray-100 transition-opacity ${
                          index === slideIndex
                            ? "opacity-100 ring-2 ring-inset ring-primary"
                            : "opacity-60 hover:opacity-100"
                        }`}
                        aria-label={`Preview ${slide.alt}`}
                      >
                        <Image
                          src={slide.image}
                          alt=""
                          fill
                          className="object-cover"
                          sizes="10vw"
                        />
                      </button>
                    </ScrollRevealItem>
                  ))}
                </ScrollRevealStagger>
              </ScrollReveal>

              <ScrollReveal
                className="flex flex-col bg-white lg:col-span-5"
                x={24}
                y={0}
                delay={0.3}
              >
                <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 sm:px-6">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-secondary">
                    Notice Board
                  </h3>
                  <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold text-primary">
                    {previewNotices.length} New
                  </span>
                </div>

                <ScrollRevealStagger
                  className="flex-1 divide-y divide-gray-100 overflow-y-auto lg:min-h-[500px] lg:max-h-[540px] xl:min-h-[540px] xl:max-h-[580px]"
                  amount={0.05}
                >
                  {previewNotices.map((notice, index) => {
                    const dateParts = notice.date.replace(",", "").split(" ");
                    const day = dateParts[0];
                    const month = dateParts[1]?.slice(0, 3) ?? "";

                    return (
                      <ScrollRevealItem key={notice.id} y={14}>
                        <Link
                          href={notice.href}
                          className={`group flex gap-4 px-5 py-4 transition-colors hover:bg-gray-50 sm:px-6 ${
                            index === 0 ? "bg-gray-50/80" : ""
                          }`}
                        >
                          <div className="flex min-w-[52px] shrink-0 flex-col items-center justify-center rounded-lg bg-gray-100 px-2 py-1.5 text-center">
                            <span className="text-[9px] font-bold uppercase tracking-wide text-black/45">
                              {month}
                            </span>
                            <span className="text-lg font-bold leading-none text-primary">
                              {day}
                            </span>
                          </div>
                          <div className="min-w-0 flex-1 pt-0.5">
                            <p className="text-[10px] uppercase tracking-wide text-black/40">
                              {notice.date}
                            </p>
                            <p className="mt-1 text-sm font-medium leading-snug text-secondary group-hover:text-primary">
                              {notice.title}
                            </p>
                          </div>
                          <FiArrowRight className="mt-2 shrink-0 text-black/25 transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
                        </Link>
                      </ScrollRevealItem>
                    );
                  })}
                </ScrollRevealStagger>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.55, ease: REVEAL_EASE }}
                >
                  <Link
                    href={NOTICES_VIEW_ALL_HREF}
                    className="flex items-center justify-center gap-2 border-t border-gray-100 px-5 py-4 text-xs font-bold uppercase tracking-widest text-secondary transition-colors hover:bg-primary hover:text-white sm:px-6"
                  >
                    View All Notices
                    <FiArrowRight />
                  </Link>
                </motion.div>
              </ScrollReveal>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
