"use client";

import ImageMarquee from "@/components/common/image-marquee";
import { FOUNDING_COMMITTEE_MEMBERS } from "@/data/foundingCommittee";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export default function FoundingCommittee() {
  return (
    <section
      id="founding-committee"
      className="club-section scroll-mt-24 bg-white py-10 md:py-14"
    >
      <div className="maaleen-container">
        <ScrollReveal>
           <div className="text-center mb-8">
             <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm mb-2 block">Leadership</span>
             <h2 className="text-3xl md:text-4xl font-extrabold text-secondary uppercase tracking-tight">Founding Committee</h2>
             <div className="w-20 h-1 bg-primary mx-auto mt-4"></div>
          </div>
        </ScrollReveal>
      </div>
      <ScrollReveal y={20}>
         <ImageMarquee items={FOUNDING_COMMITTEE_MEMBERS} speed={0.55} />
      </ScrollReveal>
    </section>
  );
}
