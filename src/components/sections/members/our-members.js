"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { OUR_MEMBERS } from "@/data/ourMembers";
import { REVEAL_EASE } from "@/components/ui/scroll-reveal";
import {
  useSliderSectionReveal,
  SliderRevealItem,
} from "@/components/ui/slider-reveal";
import SectionHeader from "@/components/ui/section-header";
import "swiper/css";
import "swiper/css/navigation";

function MemberCard({ member }) {
  const memberType = member.isFoundingMember
    ? "Founding Member"
    : "Club Member";

  return (
    <motion.article
      whileHover={{
        y: -10,
        transition: { duration: 0.4, ease: REVEAL_EASE },
      }}
      className="group relative flex h-[420px] flex-col overflow-hidden rounded-md border border-gray-100 bg-white shadow-[0_4px_20px_rgb(0,0,0,0.03)] transition-shadow duration-300 hover:shadow-[0_16px_40px_rgb(246,23,3,0.15)]"
    >
      <div className="relative h-[240px] w-full shrink-0 overflow-hidden bg-gray-100">
        <Image
          src={member.image}
          alt={member.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        {member.isFoundingMember && (
          <div className="absolute right-4 top-4 z-10 bg-primary px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest text-white shadow-md">
            Founding
          </div>
        )}
      </div>

      <div className="relative z-10 flex flex-1 flex-col justify-center bg-white p-6 text-center">
        <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-transparent via-gray-100 to-transparent transition-all duration-300 group-hover:via-primary" />
        <h3 className="mb-1 line-clamp-1 text-xl font-bold text-secondary">
          {member.name}
        </h3>
        <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.15em] text-primary">
          {memberType}
        </p>
        <div className="mx-auto mb-4 h-px w-8 bg-gray-200 transition-all duration-300 group-hover:w-16 group-hover:bg-primary" />
        <p className="mb-1 line-clamp-1 text-sm font-medium text-gray-700">
          {member.designation}
        </p>
        <p className="line-clamp-1 text-xs text-gray-500">{member.company}</p>
      </div>
    </motion.article>
  );
}

export default function OurMembers() {
  const { containerRef, isInView, onSwiperReady, shouldAnimateSlide } =
    useSliderSectionReveal();

  return (
    <section
      id="our-members"
      className="club-section scroll-mt-24 bg-white py-10 md:py-14"
    >
      <div className="maaleen-container">
        <SectionHeader eyebrow="Club Family" title="Our Members" />

        <div ref={containerRef} className="group/slider relative mt-8">
          <div className="pointer-events-none absolute inset-y-0 left-4 right-4 z-20 flex items-center justify-between opacity-0 transition-opacity duration-300 group-hover/slider:opacity-100 sm:left-6 sm:right-6">
            <button
              type="button"
              className="members-prev swiper-nav-btn pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full border border-gray-100 bg-white text-secondary shadow-lg transition-transform hover:scale-110 hover:bg-primary hover:text-white"
            >
              <FiChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              className="members-next swiper-nav-btn pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full border border-gray-100 bg-white text-secondary shadow-lg transition-transform hover:scale-110 hover:bg-primary hover:text-white"
            >
              <FiChevronRight className="h-6 w-6" />
            </button>
          </div>
          <Swiper
            modules={[Navigation, Autoplay]}
            navigation={{
              prevEl: ".members-prev",
              nextEl: ".members-next",
            }}
            onSwiper={onSwiperReady}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              500: { slidesPerView: 2 },
              800: { slidesPerView: 3 },
              1100: { slidesPerView: 4 },
            }}
            className="py-8"
          >
            {OUR_MEMBERS.map((member, index) => (
              <SwiperSlide key={member.id} className="!h-auto pb-8">
                <SliderRevealItem
                  index={index}
                  isInView={isInView}
                  shouldAnimateSlide={shouldAnimateSlide}
                  variant="card"
                >
                  <MemberCard member={member} />
                </SliderRevealItem>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
