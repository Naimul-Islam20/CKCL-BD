"use client";

import Image from "next/image";
import { useRef, useState, useCallback } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Parallax } from "swiper/modules";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/parallax";

const AUTOPLAY_MS = 6000;

const HERO_SLIDES = [
  { src: "/home/hero.jpg", alt: "CKCL venue" },
  { src: "/second-hero.jpg", alt: "Club lounge" },
  { src: "/play-zone.jpg", alt: "Play zone" },
  { src: "/home/royal1.jpg", alt: "Guest house" },
  { src: "/home/deals2.jpg", alt: "Convention hall" },
  { src: "/home/bite1.jpg", alt: "Dining" },
];

export default function HeroSection() {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const goToSlide = useCallback((index) => {
    swiperRef.current?.slideToLoop(index);
  }, []);

  return (
    <section className="relative -mt-[4.25rem] w-full overflow-hidden bg-black pt-[4.25rem] sm:-mt-20 sm:pt-20 lg:-mt-[6.5rem] lg:pt-[6.5rem]">
      <div className="group/hero relative h-[72vh] min-h-[380px] w-full max-h-[880px] sm:h-[78vh] md:h-[82vh]">
        <Swiper
          modules={[Autoplay, Navigation, Parallax]}
          parallax
          speed={750}
          slidesPerView={1}
          loop
          autoplay={{
            delay: AUTOPLAY_MS,
            disableOnInteraction: false,
          }}
          navigation={{ prevEl: ".hero-prev", nextEl: ".hero-next" }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          className="hero-swiper !absolute inset-0 h-full w-full"
        >
          {HERO_SLIDES.map((slide, index) => (
            <SwiperSlide key={slide.src} className="!h-full overflow-hidden">
              <div
                className="relative h-[120%] w-full"
                data-swiper-parallax="-18%"
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  className="hero-slide-img object-cover"
                  sizes="100vw"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black/55 via-transparent to-black/15" />

        <nav
          aria-label="Slide navigation"
          className="absolute right-5 top-1/2 z-10 hidden -translate-y-1/2 flex-col gap-5 md:flex lg:right-10"
        >
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={slide.src}
                type="button"
                aria-label={`Slide ${index + 1}`}
                aria-current={isActive ? "true" : undefined}
                onClick={() => goToSlide(index)}
                className="group flex items-center gap-3 text-left"
              >
                <span
                  className={`h-px transition-all duration-500 ${
                    isActive
                      ? "w-10 bg-primary"
                      : "w-5 bg-white/35 group-hover:w-7 group-hover:bg-white/60"
                  }`}
                />
                <span
                  className={`min-w-[1.25rem] text-[11px] font-bold tracking-[0.25em] transition-colors duration-300 ${
                    isActive ? "text-white" : "text-white/35 group-hover:text-white/70"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="absolute inset-x-0 bottom-0 z-10">
          <div className="flex items-end justify-between gap-4 px-4 pb-5 pt-16 sm:px-8 sm:pb-7">
            <div className="flex min-w-0 flex-1 flex-col gap-3">
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((slide, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={slide.src}
                      type="button"
                      aria-label={`Go to slide ${index + 1}`}
                      onClick={() => goToSlide(index)}
                      className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/25"
                    >
                      <span
                        key={isActive ? `active-${activeIndex}` : `idle-${index}`}
                        className={`absolute inset-y-0 left-0 rounded-full bg-primary ${
                          isActive ? "hero-progress-bar" : "w-0"
                        }`}
                        style={
                          isActive
                            ? { animationDuration: `${AUTOPLAY_MS}ms` }
                            : undefined
                        }
                      />
                    </button>
                  );
                })}
              </div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-white/50 md:hidden">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(HERO_SLIDES.length).padStart(2, "0")}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <button
                type="button"
                aria-label="Previous slide"
                className="hero-prev hero-dock-btn"
              >
                <FiChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                className="hero-next hero-dock-btn"
              >
                <FiChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
