"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiPlus, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { GALLERY_IMAGES } from "@/data/gallery";
import { REVEAL_EASE } from "@/components/ui/scroll-reveal";
import {
  useSliderSectionReveal,
  SliderRevealItem,
} from "@/components/ui/slider-reveal";
import SectionHeader from "@/components/ui/section-header";
import GalleryLightbox from "@/components/sections/gallery/gallery-lightbox";

function GalleryTile({ item, onOpen }) {
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(item.id)}
      whileHover={{
        scale: 1.05,
        transition: { duration: 0.4, ease: REVEAL_EASE },
      }}
      whileTap={{ scale: 0.98 }}
      className="group relative block aspect-square w-full overflow-hidden rounded-md bg-gray-900 shadow-md"
      aria-label={`View ${item.alt}`}
    >
      <Image
        src={item.image}
        alt={item.alt}
        fill
        className="object-cover opacity-90 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-100"
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
      />
      <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
        <motion.div
          className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/90 text-white"
          whileHover={{ scale: 1.15, rotate: 90 }}
          transition={{ duration: 0.35, ease: REVEAL_EASE }}
        >
          <FiPlus className="text-2xl" />
        </motion.div>
      </div>
    </motion.button>
  );
}

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const { containerRef, isInView, onSwiperReady, shouldAnimateSlide } =
    useSliderSectionReveal();

  const openLightbox = (id) => {
    const index = GALLERY_IMAGES.findIndex((item) => item.id === id);
    if (index >= 0) setLightboxIndex(index);
  };

  return (
    <section
      id="gallery"
      className="club-section relative scroll-mt-24 bg-gray-50/50 py-10 md:py-14"
    >
      <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
      <div className="maaleen-container">
        <SectionHeader eyebrow="Moments" title="Our Gallery" />

        <div ref={containerRef} className="group/slider relative mt-8">
          <div className="pointer-events-none absolute inset-y-0 left-4 right-4 z-20 flex items-center justify-between opacity-0 transition-opacity duration-300 group-hover/slider:opacity-100 sm:left-6 sm:right-6">
            <button
              type="button"
              className="gallery-prev swiper-nav-btn pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-secondary shadow-lg transition-transform hover:scale-110 hover:bg-primary hover:text-white"
            >
              <FiChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              className="gallery-next swiper-nav-btn pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-secondary shadow-lg transition-transform hover:scale-110 hover:bg-primary hover:text-white"
            >
              <FiChevronRight className="h-6 w-6" />
            </button>
          </div>
          <Swiper
            modules={[Navigation, Autoplay]}
            navigation={{
              prevEl: ".gallery-prev",
              nextEl: ".gallery-next",
            }}
            onSwiper={onSwiperReady}
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            spaceBetween={20}
            slidesPerView={2}
            breakpoints={{
              640: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
              1280: { slidesPerView: 5 },
            }}
            className="px-2 py-4"
          >
            {GALLERY_IMAGES.map((item, index) => (
              <SwiperSlide key={item.id} className="!h-auto pb-4 pt-2">
                <SliderRevealItem
                  index={index}
                  isInView={isInView}
                  shouldAnimateSlide={shouldAnimateSlide}
                  variant="tile"
                >
                  <GalleryTile item={item} onOpen={openLightbox} />
                </SliderRevealItem>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <GalleryLightbox
        images={GALLERY_IMAGES}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndexChange={setLightboxIndex}
      />
    </section>
  );
}
