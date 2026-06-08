"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { FiChevronLeft, FiChevronRight, FiArrowRight } from "react-icons/fi";
import { FACILITIES } from "@/data/facilities";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import SectionHeader from "@/components/ui/section-header";
import "swiper/css";
import "swiper/css/navigation";

function FacilityCard({ item }) {
  return (
    <article className="group relative h-[400px] w-full overflow-hidden rounded-md bg-gray-900 shadow-xl">
      <Image
        src={item.image}
        alt={item.title}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-300" />
      
      <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end transition-all duration-300 transform translate-y-8 group-hover:translate-y-0">
        <h3 className="text-xl font-bold uppercase tracking-wide text-white mb-2">
          {item.title}
        </h3>
        <p className="text-sm leading-relaxed text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 line-clamp-3 mb-4">
          {item.description}
        </p>
        <button className="flex items-center text-primary font-semibold text-sm uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-150 hover:text-white">
          <span>Explore</span>
          <FiArrowRight className="ml-2" />
        </button>
      </div>
    </article>
  );
}

export default function Facilities() {
  return (
    <section id="facilities" className="club-section scroll-mt-24 bg-gray-50/50 py-10 md:py-14 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
      <div className="maaleen-container">
        <ScrollReveal>
          <div className="text-center mb-8">
             <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm mb-2 block">Amenities</span>
             <h2 className="text-3xl md:text-4xl font-extrabold text-secondary uppercase tracking-tight">World-Class Facilities</h2>
             <div className="w-20 h-1 bg-primary mx-auto mt-4"></div>
          </div>
        </ScrollReveal>

        <ScrollReveal y={20}>
          <div className="relative mt-8 group/slider">
            <div className="pointer-events-none absolute inset-y-0 left-4 right-4 sm:left-6 sm:right-6 z-20 flex items-center justify-between opacity-0 group-hover/slider:opacity-100 transition-opacity duration-300">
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
              {FACILITIES.map((item) => (
                <SwiperSlide key={item.id} className="!h-auto pb-8">
                  <FacilityCard item={item} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
