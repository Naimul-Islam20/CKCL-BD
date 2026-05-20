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
    <section className="overflow-hidden border-t border-gray-100 bg-white py-6 md:py-16">
      <div className="maaleen-container">
        <div className="grid grid-cols-1 items-stretch gap-0 overflow-hidden rounded-lg bg-primary lg:grid-cols-2">
          <ScrollReveal className="relative order-1 h-[250px] min-h-[250px] overflow-hidden bg-gray-200 lg:order-2 lg:h-auto" y={40}>
            <Image
              src="/Play.jpg"
              alt="Children's Outdoor Play Zone"
              fill
              unoptimized
              className="object-cover transition-transform duration-700"
            />
          </ScrollReveal>

          <div className="order-2 flex flex-col space-y-4 p-4 md:p-8 lg:order-1 lg:p-10">
            <ScrollReveal y={32}>
              <h2 className="mb-4 text-xl font-bold uppercase leading-tight tracking-tighter text-white sm:text-2xl md:text-4xl">
                Children’s Outdoor <br /> Play Zone
              </h2>

              <p className="mb-8 max-w-xl text-base font-bold leading-relaxed text-white opacity-90 md:text-lg">
                Giving your children the freedom to explore, learn, and grow in a
                naturally inspired environment designed for pure fun and maximum
                safety.
              </p>
            </ScrollReveal>

            <ScrollRevealStagger
              className="mb-10 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-2"
              stagger={0.12}
            >
              {features.map((feature) => (
                <ScrollRevealItem key={feature.title} y={24}>
                  <div className="flex flex-col items-center gap-3 text-center md:flex-row md:items-start md:text-left md:gap-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white md:h-10 md:w-10">
                      <feature.icon className="h-4 w-4 md:h-5 md:w-5" />
                    </div>
                    <div>
                      <h4 className="mb-1 text-[10px] font-bold uppercase leading-none tracking-tight text-[#1a1a1a] md:text-lg">
                        {feature.title}
                      </h4>
                      <p className="text-[8px] font-medium leading-tight text-white opacity-90 md:text-xs">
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
                className="btn-secondary !w-fit !self-start !rounded-lg !px-4 !py-2 !text-white hover:!text-white"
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
