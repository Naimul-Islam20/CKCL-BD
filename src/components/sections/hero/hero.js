"use client";

import Image from "next/image";
import { useRef, useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { HERO_IMAGES } from "@/data/stockImages";
import { REVEAL_EASE } from "@/components/ui/scroll-reveal";
import "swiper/css";
import "swiper/css/effect-fade";

const AUTOPLAY_MS = 4500;
const HERO_SLIDES = HERO_IMAGES;

export default function HeroSection() {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const goTo = useCallback((index) => {
    swiperRef.current?.slideToLoop(index);
  }, []);

  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === "visible") {
        swiperRef.current?.autoplay?.start();
      }
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-black">
      <div className="relative h-[48vh] min-h-[220px] w-full sm:h-[55vh] md:h-[min(72vh,720px)] md:min-h-[400px] lg:h-[min(88vh,820px)] lg:min-h-[480px]">
        <Swiper
          modules={[Autoplay, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={900}
          slidesPerView={1}
          loop
          autoplay={{
            delay: AUTOPLAY_MS,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
            waitForTransition: false,
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            swiper.autoplay?.start();
          }}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          className="hero-swiper !absolute inset-0 h-full w-full bg-black"
        >
          {HERO_SLIDES.map((slide, index) => (
            <SwiperSlide
              key={slide.src}
              className="hero-slide !h-full !w-full !overflow-hidden bg-black"
            >
              <div className="absolute inset-0">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  className="hero-slide-img object-cover object-center"
                  sizes="100vw"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => swiperRef.current?.slidePrev()}
          className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-sm transition-colors hover:border-primary hover:bg-primary sm:left-5 sm:h-11 sm:w-11 md:left-6"
        >
          <FiChevronLeft className="text-lg sm:text-xl" />
        </button>
        <button
          type="button"
          aria-label="Next slide"
          onClick={() => swiperRef.current?.slideNext()}
          className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-sm transition-colors hover:border-primary hover:bg-primary sm:right-5 sm:h-11 sm:w-11 md:right-6"
        >
          <FiChevronRight className="text-lg sm:text-xl" />
        </button>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/55 via-black/10 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/70 to-transparent" />

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.15, delay: 0.5, ease: REVEAL_EASE }}
          className="absolute inset-x-0 bottom-0 z-10 border-t border-white/10 bg-black/25 backdrop-blur-sm"
        >
          <div className="maaleen-container flex items-center justify-between gap-4 py-4 sm:py-5">
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-primary">
                Chittagong Khulshi Club
              </p>
              <AnimatePresence mode="wait">
                <motion.p
                  key={HERO_SLIDES[activeIndex].label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.65, ease: REVEAL_EASE }}
                  className="mt-1 truncate text-lg font-light text-white sm:text-2xl"
                >
                  {HERO_SLIDES[activeIndex].label}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="hidden items-center gap-1 sm:flex">
              {HERO_SLIDES.map((slide, index) => (
                <button
                  key={slide.src}
                  type="button"
                  aria-label={`Go to ${slide.label}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  onClick={() => goTo(index)}
                  className={`h-1 rounded-full transition-all duration-500 ${
                    index === activeIndex
                      ? "w-10 bg-primary"
                      : "w-4 bg-white/30 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>

            <span className="hidden shrink-0 text-sm tabular-nums text-white/50 sm:block">
              {String(activeIndex + 1).padStart(2, "0")}
              <span className="mx-1 text-white/25">/</span>
              {String(HERO_SLIDES.length).padStart(2, "0")}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
