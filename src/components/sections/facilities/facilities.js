"use client";

import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { FACILITIES } from "@/data/facilities";
import { ScrollReveal, ScrollRevealStagger, ScrollRevealItem } from "@/components/ui/scroll-reveal";

function FacilityCard({ item }) {
  return (
    <article className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-100">
      <Image
        src={item.image}
        alt={item.title}
        fill
        className="object-cover"
        sizes="(max-width: 640px) 50vw, 33vw"
      />
      <div className="absolute inset-x-0 bottom-0 bg-black/65 px-3 py-2.5 backdrop-blur-[2px] sm:px-3.5 sm:py-3">
        <h3 className="text-sm font-semibold text-white">{item.title}</h3>
        <p className="mt-0.5 line-clamp-1 text-[11px] leading-snug text-white/75">
          {item.description}
        </p>
      </div>
    </article>
  );
}

export default function Facilities() {
  return (
    <section
      id="facilities"
      className="scroll-mt-24 bg-white py-10 md:py-12"
    >
      <div className="maaleen-container">
        <ScrollReveal y={28}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                Amenities
              </p>
              <h2 className="mt-1.5 text-2xl font-bold text-black md:text-3xl">
                World-Class Facilities
              </h2>
            </div>
            <Link
              href="/facilities"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-black/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-black/70 transition-colors hover:border-primary hover:bg-primary hover:text-white"
            >
              View All
              <FiArrowRight />
            </Link>
          </div>
        </ScrollReveal>

        <ScrollRevealStagger className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-3 md:gap-4">
          {FACILITIES.map((item) => (
            <ScrollRevealItem key={item.id} y={28} scale={0.94}>
              <FacilityCard item={item} />
            </ScrollRevealItem>
          ))}
        </ScrollRevealStagger>
      </div>
    </section>
  );
}
