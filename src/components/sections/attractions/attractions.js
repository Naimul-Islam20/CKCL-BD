"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import AnimatedButton from "@/components/ui/annimation_button";
import {
  ScrollReveal,
  ScrollRevealItem,
  ScrollRevealStagger,
} from "@/components/ui/scroll-reveal";
import { HOME_NAV_SECTIONS } from "@/lib/scrollToSection";

const attractions = [
  {
    title: "Arcade Zone",
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2070&auto=format&fit=crop",
    link: "#",
  },
  {
    title: "AR/VR Zone",
    image:
      "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?q=80&w=2070&auto=format&fit=crop",
    link: "#",
  },
  {
    title: "Racing Zone",
    image:
      "https://images.unsplash.com/photo-1547394765-185e1e68f34e?q=80&w=2070&auto=format&fit=crop",
    link: "#",
  },
  {
    title: "Kidz Zone",
    image:
      "https://images.unsplash.com/photo-1566411520896-01e7ca4726af?q=80&w=2070&auto=format&fit=crop",
    link: "#",
  },
  {
    title: "Bowling Zone",
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2070&auto=format&fit=crop",
    link: "#",
  },
  {
    title: "War Zone",
    image:
      "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=2070&auto=format&fit=crop",
    link: "#",
  },
];

export default function Attractions() {
  return (
    <section
      id={HOME_NAV_SECTIONS.gaming}
      className="min-w-0 scroll-mt-24 overflow-hidden bg-[#f9f9f9] py-6 md:py-10"
    >
      <div className="maaleen-container">
        <ScrollReveal className="mb-3 text-center md:mb-6">
          <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.4em] text-secondary">
            Level Up Your Fun
          </h2>
          <h3 className="text-2xl font-bold uppercase leading-tight text-primary sm:text-3xl md:text-4xl">
            Digital Gaming Arcade
          </h3>
        </ScrollReveal>

        <ScrollRevealStagger
          className="grid grid-cols-1 gap-0 md:grid-cols-2 md:gap-6 lg:grid-cols-3"
          stagger={0.16}
          delayChildren={0.15}
        >
          {attractions.map((item, index) => (
            <ScrollRevealItem key={item.title} y={40}>
              <Link href={item.link} className="block outline-none">
              <div className="relative h-[min(72vw,320px)] min-h-[240px] cursor-pointer overflow-hidden rounded-none sm:h-[340px] sm:min-h-0 sm:rounded-lg md:h-[400px] lg:h-[450px]">
                {/* Background Image */}
                <div className="absolute inset-0">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                {/* Content */}
                <div className="absolute inset-0 z-10 flex flex-col items-start justify-end p-4 sm:p-5 md:p-7">
                  <motion.h3
                    className="mb-3 text-lg font-semibold uppercase leading-none tracking-tighter text-white sm:mb-4 sm:text-xl md:text-2xl"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.85,
                      delay: 0.3 + (index % 3) * 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {item.title}
                  </motion.h3>

                  <div>
                    <AnimatedButton className="pointer-events-none !px-6 !py-2 text-xs font-bold uppercase tracking-widest">
                      Play Now
                    </AnimatedButton>
                  </div>
                </div>
              </div>
            </Link>
            </ScrollRevealItem>
          ))}
        </ScrollRevealStagger>
      </div>
    </section>
  );
}
