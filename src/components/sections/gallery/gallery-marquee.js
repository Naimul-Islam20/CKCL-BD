"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export default function GalleryMarquee({ items, speed = 0.35, onImageClick }) {
  const trackRef = useRef(null);
  const isPausedRef = useRef(false);
  const duplicatedItems = [...items, ...items];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let animationId;
    let position = 0;

    const animate = () => {
      if (!isPausedRef.current) {
        position -= speed;
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0 && position <= -halfWidth) position = 0;
        track.style.transform = `translateX(${position}px)`;
      }
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [items, speed]);

  return (
    <div
      className="w-full overflow-hidden"
      onMouseEnter={() => {
        isPausedRef.current = true;
      }}
      onMouseLeave={() => {
        isPausedRef.current = false;
      }}
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        {duplicatedItems.map((item, index) => (
          <button
            key={`${item.id}-${index}`}
            type="button"
            onClick={() => onImageClick?.(item.id)}
            className="relative mx-2 h-[220px] w-[310px] shrink-0 overflow-hidden rounded-lg bg-gray-100 sm:mx-2.5 sm:h-[260px] sm:w-[360px]"
            aria-label={`View ${item.alt}`}
          >
            <Image
              src={item.image}
              alt={item.alt}
              fill
              className="object-cover"
              sizes="360px"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
