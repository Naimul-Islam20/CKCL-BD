"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export default function ImageMarquee({ items, speed = 0.6 }) {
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
      className="w-full overflow-hidden pb-2"
      onMouseEnter={() => {
        isPausedRef.current = true;
      }}
      onMouseLeave={() => {
        isPausedRef.current = false;
      }}
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        {duplicatedItems.map((item, index) => (
          <div
            key={`${item.id}-${index}`}
            className="mx-3 flex w-[140px] shrink-0 flex-col items-center sm:mx-4 sm:w-[160px]"
          >
            <div className="relative h-32 w-32 overflow-hidden rounded-full bg-gray-100 sm:h-36 sm:w-36">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover"
                sizes="160px"
              />
            </div>
            <p className="mt-3 text-center text-sm font-semibold text-secondary">
              {item.name}
            </p>
            {item.role && (
              <p className="mt-0.5 text-center text-xs text-black/50">
                {item.role}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
