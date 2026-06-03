"use client";

import React from "react";
import Image from "next/image";
import AnimatedButton from "@/components/ui/annimation_button";
import { FiShield, FiActivity, FiHeart, FiStar } from "react-icons/fi";
import {
  ScrollReveal,
  ScrollRevealItem,
  ScrollRevealStagger,
} from "@/components/ui/scroll-reveal";
import { HOME_NAV_SECTIONS } from "@/lib/scrollToSection";

const features = [
  {
    icon: FiShield,
    title: "Safe Environment",
    desc: "100% certified safety standard equipment.",
  },
  {
    icon: FiActivity,
    title: "Interactive Play",
    desc: "Designed to thrill every little explorer.",
  },
  {
    icon: FiHeart,
    title: "Parent's Lounge",
    desc: "Relax while watching your kids play safely.",
  },
  {
    icon: FiStar,
    title: "Exclusive Zones",
    desc: "Separated play areas for all age groups.",
  },
];

export default function SummerPass() {
  return (
    <section
      id={HOME_NAV_SECTIONS.festivals}
      className="min-w-0 scroll-mt-24 overflow-hidden border-t border-gray-100 bg-white py-6 md:py-12 lg:py-16"
    >
      <div className="maaleen-container">
        <div className="grid grid-cols-1 items-stretch gap-0 overflow-hidden rounded-lg bg-primary lg:grid-cols-2">
          <ScrollReveal className="relative order-1 h-[220px] min-h-[220px] overflow-hidden bg-gray-200 sm:h-[280px] sm:min-h-[280px] md:h-[340px] lg:order-2 lg:min-h-[420px] lg:h-auto" y={40}>
            <Image
              src="/Play.jpg"
              alt="Children's Outdoor Play Zone"
              fill
              unoptimized
              className="object-cover transition-transform duration-700"
            />
          </ScrollReveal>

          <div className="order-2 flex flex-col space-y-4 p-4 sm:p-6 md:p-8 lg:order-1 lg:p-10">
            <ScrollReveal y={32}>
              <h2 className="mb-3 text-lg font-bold uppercase leading-tight tracking-tighter text-white sm:mb-4 sm:text-2xl md:text-3xl lg:text-4xl">
                Children’s Outdoor <br className="hidden sm:inline" /> Play Zone
              </h2>

              <p className="mb-6 max-w-xl text-sm font-bold leading-relaxed text-white opacity-90 sm:mb-8 sm:text-base md:text-lg">
                Giving your children the freedom to explore, learn, and grow in a
                naturally inspired environment designed for pure fun and maximum
                safety.
              </p>
            </ScrollReveal>

            <ScrollRevealStagger
              className="mb-8 grid grid-cols-1 gap-4 sm:mb-10 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-6"
              stagger={0.12}
            >
              {features.map((feature) => (
                <ScrollRevealItem key={feature.title} y={24}>
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white sm:h-10 sm:w-10">
                      <feature.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="mb-1 text-xs font-bold uppercase leading-snug tracking-tight text-[#1a1a1a] sm:text-sm md:text-base lg:text-lg">
                        {feature.title}
                      </h4>
                      <p className="text-[11px] font-medium leading-snug text-white/90 sm:text-xs md:text-sm">
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                </ScrollRevealItem>
              ))}
            </ScrollRevealStagger>

            <ScrollReveal delay={0.15}>
              <AnimatedButton
                variant="secondary"
                className="btn-secondary !w-full !rounded-lg !px-4 !py-2.5 !text-white hover:!text-white sm:!w-fit sm:!self-start"
              >
                Explore The Play Zone
              </AnimatedButton>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
