"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { OUR_MEMBERS } from "@/data/ourMembers";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import "swiper/css";
import "swiper/css/navigation";

function MemberCard({ member }) {
  const memberType = member.isFoundingMember ? "Founding Member" : "Club Member";

  return (
    <article className="group relative flex h-[420px] flex-col overflow-hidden rounded-md bg-white border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300">
      <div className="relative h-[240px] w-full overflow-hidden bg-gray-100 shrink-0">
        <Image
          src={member.image}
          alt={member.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        {member.isFoundingMember && (
           <div className="absolute top-4 right-4 bg-gradient-to-r from-[var(--color-club-gold)] to-yellow-500 text-white text-[9px] font-bold uppercase tracking-widest px-3 py-1.5 rounded shadow-md z-10">
             Founding
           </div>
        )}
      </div>
      
      <div className="flex flex-col flex-1 p-6 text-center justify-center bg-white z-10 relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gray-100 to-transparent group-hover:via-primary transition-all duration-300"></div>
        <h3 className="text-xl font-bold text-secondary mb-1 line-clamp-1">{member.name}</h3>
        <p className="text-primary text-[10px] font-bold uppercase tracking-[0.15em] mb-4">{memberType}</p>
        
        <div className="w-8 h-px bg-gray-200 mx-auto mb-4 group-hover:w-16 group-hover:bg-primary transition-all duration-300"></div>
        
        <p className="text-sm font-medium text-gray-700 mb-1 line-clamp-1">{member.designation}</p>
        <p className="text-xs text-gray-500 line-clamp-1">{member.company}</p>
      </div>
    </article>
  );
}

export default function OurMembers() {
  return (
    <section
      id="our-members"
      className="club-section scroll-mt-24 bg-white py-10 md:py-14"
    >
      <div className="maaleen-container">
        <ScrollReveal>
           <div className="text-center mb-8">
             <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm mb-2 block">Club Family</span>
             <h2 className="text-3xl md:text-4xl font-extrabold text-secondary uppercase tracking-tight">Our Members</h2>
             <div className="w-20 h-1 bg-primary mx-auto mt-4"></div>
          </div>
        </ScrollReveal>

        <ScrollReveal y={20}>
          <div className="relative mt-8 group/slider">
            <div className="pointer-events-none absolute inset-y-0 left-4 right-4 sm:left-6 sm:right-6 z-20 flex items-center justify-between opacity-0 group-hover/slider:opacity-100 transition-opacity duration-300">
              <button
                type="button"
                className="members-prev swiper-nav-btn pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-secondary shadow-lg transition-transform hover:scale-110 hover:bg-primary hover:text-white border border-gray-100"
              >
                <FiChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                className="members-next swiper-nav-btn pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-secondary shadow-lg transition-transform hover:scale-110 hover:bg-primary hover:text-white border border-gray-100"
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
              {OUR_MEMBERS.map((member) => (
                <SwiperSlide key={member.id} className="!h-auto pb-8">
                  <MemberCard member={member} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
