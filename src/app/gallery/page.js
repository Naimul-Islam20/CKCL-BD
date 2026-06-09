"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FiMaximize2 } from "react-icons/fi";
import { GALLERY_IMAGES } from "@/data/gallery";
import GalleryLightbox from "@/components/sections/gallery/gallery-lightbox";

export default function GalleryPage() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openAt = (id) => {
    const index = GALLERY_IMAGES.findIndex((item) => item.id === id);
    if (index >= 0) setLightboxIndex(index);
  };

  return (
    <main className="min-h-screen bg-gray-50 py-10 md:py-14">
      <div className="maaleen-container">
        <Link
          href="/"
          className="mb-6 inline-block text-sm font-semibold text-primary hover:underline"
        >
          ← Back to Home
        </Link>

        <div className="mb-10 border-b border-black/8 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            Moments
          </p>
          <h1 className="mt-2 text-3xl font-bold text-black md:text-4xl">
            All Gallery Images
          </h1>
          <p className="mt-2 text-sm text-black/55">
            Events, venues, and memorable moments at CKCL.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {GALLERY_IMAGES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openAt(item.id)}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-black text-left"
              aria-label={`View ${item.alt}`}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
              <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/20" />
              <span className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-black opacity-0 transition-opacity group-hover:opacity-100">
                <FiMaximize2 className="text-sm" />
              </span>
              <div className="absolute inset-x-0 bottom-0 bg-black/60 px-3 py-2">
                <p className="line-clamp-1 text-xs font-medium text-white">{item.alt}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <GalleryLightbox
        images={GALLERY_IMAGES}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndexChange={setLightboxIndex}
      />
    </main>
  );
}
