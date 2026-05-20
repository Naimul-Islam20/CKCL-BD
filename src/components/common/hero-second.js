"use client";
import React from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const HeroSection = ({ title = "Page Name", imageUrl }) => {
  return (
    <div className="relative w-full">
      {/* Hero Image */}
      <div
        className={`w-full h-[25vh] md:h-[40vh] lg:h-[40vh] xl:h-[40vh] sm:h-[30vh] xs:h-[30vh]`}
      >
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Black Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/50"></div>

      {/* Page Title */}
      <ScrollReveal className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center" y={24}>
        <h1 className="text-3xl font-bold uppercase text-white sm:text-4xl md:text-5xl">
          {title}
        </h1>
      </ScrollReveal>
    </div>
  );
};

export default HeroSection;
