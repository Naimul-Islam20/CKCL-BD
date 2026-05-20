"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import AnimatedButton from "@/components/ui/annimation_button";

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
      "https://images.unsplash.com/photo-1538388149343-8d931b1662c2?q=80&w=2070&auto=format&fit=crop",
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
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  return (
    <section className="overflow-hidden bg-[#f9f9f9] py-3 md:py-6">
      <div className="maaleen-container">
        <div className="mb-3 text-center md:mb-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.4em] text-secondary">
              Level Up Your Fun
            </h2>
            <h3 className="text-2xl font-bold uppercase leading-tight text-primary sm:text-3xl md:text-4xl">
              Digital Gaming Arcade
            </h3>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 gap-0 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {attractions.map((item, index) => (
            <Link key={index} href={item.link} className="block outline-none">
              <motion.div
                key={isMobile ? "mob" : "desk"}
                initial={
                  isMobile
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 60, scale: 0.98 }
                }
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "0px" }}
                transition={{
                  duration: 1.2,
                  delay: isMobile ? 0 : (index % 3) * 0.12,
                  ease: [0.19, 1, 0.22, 1],
                }}
                className="relative h-[300px] cursor-pointer overflow-hidden rounded-lg sm:h-[360px] md:h-[450px]"
              >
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
                <div className="absolute inset-0 z-10 flex flex-col items-start justify-end p-5 md:p-7">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                  >
                    <h3 className="mb-4 text-xl font-semibold uppercase leading-none tracking-tighter text-white md:text-2xl">
                      {item.title}
                    </h3>
                  </motion.div>

                  <div>
                    <AnimatedButton className="pointer-events-none !px-6 !py-2 text-xs font-bold uppercase tracking-widest">
                      Play Now
                    </AnimatedButton>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
