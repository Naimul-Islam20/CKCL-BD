"use client";
import React from "react";
import {
  ScrollReveal,
  ScrollRevealItem,
  ScrollRevealStagger,
} from "@/components/ui/scroll-reveal";

const ThreeColumnSection = ({ title, items }) => {
  return (
    <div className="mx-auto max-w-[1330px] px-4 pt-5 md:px-0 md:pt-6 lg:px-0">
      <ScrollReveal className="mb-6 text-center md:py-3">
        <h2 className="text-2xl font-bold uppercase md:text-4xl">
          {title}
        </h2>
      </ScrollReveal>

      <ScrollRevealStagger
        className="grid grid-cols-2 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3 lg:gap-10"
        stagger={0.12}
      >
        {items.map((item, index) => (
          <ScrollRevealItem key={index} y={28}>
          <div className="group relative w-full overflow-hidden">
            {/* Image */}
            <img
              src={item.imgUrl}
              alt={item.overlayText}
              className="w-full h-[12vh] sm:h-[15vh] md:h-[20vh] lg:h-[200px] object-cover transition-transform duration-300 group-hover:scale-125 "
            />

            {/* Black overlay */}
            <div className="absolute top-0 left-0 w-full h-full bg-black/30 transition-opacity duration-300 group-hover:opacity-50"></div>

            {/* Overlay Text */}
            <div className="absolute bottom-4 left-4 right-4">
              <p className="text-white text-sm sm:text-base md:text-lg lg:text-2xl font-medium uppercase">
                {item.overlayText}
              </p>
            </div>
          </div>
          </ScrollRevealItem>
        ))}
      </ScrollRevealStagger>
    </div>
  );
};

export default ThreeColumnSection;
