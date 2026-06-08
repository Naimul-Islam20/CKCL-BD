"use client";

import ImageMarquee from "@/components/common/image-marquee";
import { FOUNDING_COMMITTEE_MEMBERS } from "@/data/foundingCommittee";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import SectionHeader from "@/components/ui/section-header";

export default function FoundingCommittee() {
  return (
    <section
      id="founding-committee"
      className="club-section scroll-mt-24 bg-white py-10 md:py-14"
    >
      <div className="maaleen-container">
        <SectionHeader eyebrow="Leadership" title="Founding Committee" />
      </div>
      <ScrollReveal y={28} scale={0.98} delay={0.2}>
        <ImageMarquee items={FOUNDING_COMMITTEE_MEMBERS} speed={0.55} />
      </ScrollReveal>
    </section>
  );
}
