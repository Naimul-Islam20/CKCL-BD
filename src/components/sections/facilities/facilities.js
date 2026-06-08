"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { FiChevronLeft, FiChevronRight, FiArrowRight } from "react-icons/fi";
import { FACILITIES } from "@/data/facilities";
import { REVEAL_EASE } from "@/components/ui/scroll-reveal";
import {
  useSliderSectionReveal,
  SliderRevealItem,
} from "@/components/ui/slider-reveal";
import SectionHeader from "@/components/ui/section-header";
import "swiper/css";
import "swiper/css/navigation";

function FacilityCard({ item }) {
  return (
    <motion.article
      whileHover={{
        y: -10,
        transition: { duration: 0.4, ease: REVEAL_EASE },
      }}
      className="group relative h-[400px] w-full overflow-hidden rounded-md bg-gray-900 shadow-xl"
    >
      <Image
        src={item.image}
        alt={item.title}
        fill
        className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-100"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-300" />

      <div className="absolute inset-x-0 bottom-0 flex translate-y-8 transform flex-col justify-end p-6 transition-all duration-300 group-hover:translate-y-0">
        <h3 className="mb-2 text-xl font-bold uppercase tracking-wide text-white">
          {item.title}
        </h3>
        <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-gray-300 opacity-0 transition-opacity delay-100 duration-300 group-hover:opacity-100">
          {item.description}
        </p>
        <span className="flex items-center text-sm font-semibold uppercase text-primary opacity-0 transition-opacity delay-150 duration-300 group-hover:opacity-100">
          Explore
          <FiArrowRight className="ml-2" />
        </span>
      </div>
    </motion.article>
  );
}

export default function Facilities() {
  const { containerRef, isInView, onSwiperReady, shouldAnimateSlide } =
    useSliderSectionReveal();

  return (
    <section
      id="facilities"
      className="club-section relative scroll-mt-24 bg-gray-50/50 py-10 md:py-14"
    >
      <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
      <div className="maaleen-container">
        <SectionHeader eyebrow="Amenities" title="World-Class Facilities" />

        <div ref={containerRef} className="group/slider relative mt-8">
          <div className="pointer-events-none absolute inset-y-0 left-4 right-4 z-20 flex items-center justify-between opacity-0 transition-opacity duration-300 group-hover/slider:opacity-100 sm:left-6 sm:right-6">
            <button
              type="button"
              className="facilities-prev swiper-nav-btn pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-secondary shadow-lg transition-transform hover:scale-110 hover:bg-primary hover:text-white"
            >
              <FiChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              className="facilities-next swiper-nav-btn pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-secondary shadow-lg transition-transform hover:scale-110 hover:bg-primary hover:text-white"
            >
              <FiChevronRight className="h-6 w-6" />
            </button>
          </div>
          <Swiper
            modules={[Navigation, Autoplay]}
            navigation={{
              prevEl: ".facilities-prev",
              nextEl: ".facilities-next",
            }}
            onSwiper={onSwiperReady}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 },
            }}
            className="py-8"
          >
            {FACILITIES.map((item, index) => (
              <SwiperSlide key={item.id} className="!h-auto pb-8">
                <SliderRevealItem
                  index={index}
                  isInView={isInView}
                  shouldAnimateSlide={shouldAnimateSlide}
                  variant="card"
                >
                  <FacilityCard item={item} />
                </SliderRevealItem>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
