"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FOUNDING_COMMITTEE_MEMBERS } from "@/data/foundingCommittee";
import {
  useSliderAnimation,
  SliderAnimateItem,
} from "@/components/ui/slider-reveal";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import "swiper/css";
import "swiper/css/navigation";

function CommitteeCard({ member, index }) {
  return (
    <article className="h-full">
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-gray-100">
        <Image
          src={member.image}
          alt={member.name}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 45vw, (max-width: 1024px) 33vw, 220px"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-16">
          <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-1 text-sm font-semibold text-white">{member.name}</h3>
          <p className="text-xs text-white/65">{member.role}</p>
        </div>
      </div>
    </article>
  );
}

export default function FoundingCommittee() {
  const {
    containerRef,
    variant,
    started,
    slideChangeBatch,
    onSwiperReady,
    hasPlayed,
    isEntering,
    getDelay,
    markSeen,
  } = useSliderAnimation("committee");

  return (
    <section
      id="founding-committee"
      className="scroll-mt-24 border-b border-black/5 bg-white py-10 md:py-14"
    >
      <div ref={containerRef} className="maaleen-container overflow-hidden">
        <ScrollReveal y={28}>
          <div className="group/slider relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 right-0 z-10 flex items-center justify-between px-1">
              <button
                type="button"
                aria-label="Previous"
                className="committee-prev pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-black shadow-md transition-colors hover:border-primary hover:bg-primary hover:text-white sm:h-11 sm:w-11"
              >
                <FiChevronLeft />
              </button>
              <button
                type="button"
                aria-label="Next"
                className="committee-next pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-black shadow-md transition-colors hover:border-primary hover:bg-primary hover:text-white sm:h-11 sm:w-11"
              >
                <FiChevronRight />
              </button>
            </div>

            <Swiper
              modules={[Navigation, Autoplay]}
              navigation={{
                prevEl: ".committee-prev",
                nextEl: ".committee-next",
              }}
              onSwiper={onSwiperReady}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              speed={550}
              spaceBetween={12}
              slidesPerView={2}
              breakpoints={{
                768: { slidesPerView: 3, spaceBetween: 20 },
                1024: { slidesPerView: 4, spaceBetween: 22 },
                1280: { slidesPerView: 5, spaceBetween: 24 },
              }}
              className="overflow-hidden py-2"
            >
              {FOUNDING_COMMITTEE_MEMBERS.map((member, index) => (
                <SwiperSlide key={member.id} className="!h-auto">
                  <SliderAnimateItem
                    variant={variant}
                    index={index}
                    started={started}
                    slideChangeBatch={slideChangeBatch}
                    hasPlayed={hasPlayed}
                    isEntering={isEntering}
                    getDelay={getDelay}
                    onComplete={markSeen}
                  >
                    <CommitteeCard member={member} index={index} />
                  </SliderAnimateItem>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
