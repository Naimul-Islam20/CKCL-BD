"use client";

import { useState } from "react";
import Image from "next/image";
import { FiPlus, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { GALLERY_IMAGES } from "@/data/gallery";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import GalleryLightbox from "@/components/sections/gallery/gallery-lightbox";

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = (id) => {
    const index = GALLERY_IMAGES.findIndex((item) => item.id === id);
    if (index >= 0) setLightboxIndex(index);
  };

  return (
    <section id="gallery" className="club-section scroll-mt-24 bg-gray-50/50 py-10 md:py-14 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
      <div className="maaleen-container">
        <ScrollReveal>
           <div className="text-center mb-8 flex flex-col items-center">
             <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm mb-2 block">Moments</span>
             <h2 className="text-3xl md:text-4xl font-extrabold text-secondary uppercase tracking-tight">Our Gallery</h2>
             <div className="w-20 h-1 bg-primary mx-auto mt-4"></div>
          </div>
        </ScrollReveal>

        <ScrollReveal y={20}>
          <div className="relative mt-8 group/slider">
            <div className="pointer-events-none absolute inset-y-0 left-4 right-4 sm:left-6 sm:right-6 z-20 flex items-center justify-between opacity-0 group-hover/slider:opacity-100 transition-opacity duration-300">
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
              autoplay={{ delay: 3500, disableOnInteraction: false }}
              spaceBetween={20}
              slidesPerView={2}
              breakpoints={{
                640: { slidesPerView: 3 },
                1024: { slidesPerView: 4 },
                1280: { slidesPerView: 5 },
              }}
              className="py-4 px-2"
            >
              {GALLERY_IMAGES.map((item) => (
                <SwiperSlide key={item.id} className="!h-auto pb-4 pt-2">
                  <button
                    type="button"
                    onClick={() => openLightbox(item.id)}
                    className="group relative aspect-square w-full overflow-hidden rounded-md bg-gray-900 shadow-md block"
                    aria-label={`View ${item.alt}`}
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                       <div className="w-12 h-12 rounded-full bg-primary/90 text-white flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-300 delay-100">
                          <FiPlus className="text-2xl" />
                       </div>
                    </div>
                  </button>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </ScrollReveal>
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
