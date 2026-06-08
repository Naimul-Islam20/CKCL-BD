"use client";

import Image from "next/image";
import { useRef, useState, useCallback } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, EffectFade } from "swiper/modules";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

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
      <div className="group/hero relative h-[75vh] min-h-[400px] w-full sm:h-[80vh] lg:h-[85vh]">
        <Swiper
          modules={[Autoplay, Navigation, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={800}
          slidesPerView={1}
          spaceBetween={0}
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
          className="hero-swiper !absolute inset-0 h-full w-full bg-black"
        >
          {HERO_SLIDES.map((slide, index) => (
            <SwiperSlide key={slide.src} className="hero-slide !h-full !w-full !overflow-hidden bg-black">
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

        <div className="absolute inset-x-0 bottom-0 z-10 flex justify-end gap-2 px-4 pb-5 sm:gap-3 sm:px-8 sm:pb-7">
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
    </section>
  );
}
