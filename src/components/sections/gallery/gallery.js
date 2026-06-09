"use client";

import { useState } from "react";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { GALLERY_IMAGES } from "@/data/gallery";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import GalleryMarquee from "@/components/sections/gallery/gallery-marquee";
import GalleryLightbox from "@/components/sections/gallery/gallery-lightbox";

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openAt = (id) => {
    const index = GALLERY_IMAGES.findIndex((item) => item.id === id);
    if (index >= 0) setLightboxIndex(index);
  };

  return (
    <section id="gallery" className="scroll-mt-24 bg-white py-10 md:py-12">
      <div className="maaleen-container">
        <ScrollReveal y={28}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                Moments
              </p>
              <h2 className="mt-1.5 text-2xl font-bold text-black md:text-3xl">
                Our Gallery
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-black/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-black/70 transition-colors hover:border-primary hover:bg-primary hover:text-white"
            >
              All Images
              <FiArrowRight />
            </Link>
          </div>
        </ScrollReveal>
      </div>

      <ScrollReveal className="mt-6" y={32} delay={0.2} scale={0.98}>
        <GalleryMarquee
          items={GALLERY_IMAGES}
          speed={1.4}
          onImageClick={openAt}
        />
      </ScrollReveal>

      <GalleryLightbox
        images={GALLERY_IMAGES}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndexChange={setLightboxIndex}
      />
    </section>
  );
}
