"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { OUR_MEMBERS } from "@/data/ourMembers";
import {
  useSliderAnimation,
  SliderAnimateItem,
} from "@/components/ui/slider-reveal";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import "swiper/css";
import "swiper/css/navigation";

function MemberCard({ member }) {
  return (
    <article className="h-full overflow-hidden rounded-xl bg-white/10 backdrop-blur-sm">
      <div className="relative aspect-[5/4] overflow-hidden">
        <Image
          src={member.image}
          alt={member.name}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 70vw, 220px"
        />
        {member.isFoundingMember && (
          <span className="absolute left-2 top-2 rounded bg-white px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-primary">
            Founding
          </span>
        )}
      </div>
      <div className="p-3">
        <h3 className="line-clamp-1 text-sm font-semibold text-white">
          {member.name}
        </h3>
        <p className="mt-0.5 line-clamp-1 text-[11px] text-white/65">
          {member.designation}
        </p>
        <p className="mt-0.5 line-clamp-1 text-[10px] text-white/45">
          {member.company}
        </p>
      </div>
    </article>
  );
}

export default function OurMembers() {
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
  } = useSliderAnimation("members");

  return (
    <section
      id="our-members"
      className="scroll-mt-24 bg-primary py-10 text-white md:py-12"
    >
      <div ref={containerRef} className="maaleen-container overflow-hidden">
        <ScrollReveal y={28}>
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
              Club Family
            </p>
            <h2 className="mt-1.5 text-2xl font-bold md:text-3xl">Our Members</h2>
          </div>
        </ScrollReveal>

        <ScrollReveal y={24} delay={0.2}>
          <div className="group/slider relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 right-0 z-10 flex items-center justify-between px-1">
              <button
                type="button"
                aria-label="Previous"
                className="members-prev pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/95 text-black shadow-md transition-colors hover:border-white hover:bg-white sm:h-11 sm:w-11"
              >
                <FiChevronLeft />
              </button>
              <button
                type="button"
                aria-label="Next"
                className="members-next pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/95 text-black shadow-md transition-colors hover:border-white hover:bg-white sm:h-11 sm:w-11"
              >
                <FiChevronRight />
              </button>
            </div>

            <Swiper
              modules={[Navigation, Autoplay]}
              navigation={{
                prevEl: ".members-prev",
                nextEl: ".members-next",
              }}
              onSwiper={onSwiperReady}
              autoplay={{ delay: 4500, disableOnInteraction: false }}
              speed={550}
              spaceBetween={14}
              slidesPerView={2}
              breakpoints={{
                480: { slidesPerView: 3, spaceBetween: 16 },
                768: { slidesPerView: 4, spaceBetween: 18 },
                1024: { slidesPerView: 5, spaceBetween: 20 },
                1280: { slidesPerView: 6, spaceBetween: 22 },
              }}
              className="overflow-hidden py-1"
            >
              {OUR_MEMBERS.map((member, index) => (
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
                    <MemberCard member={member} />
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
