"use client";
import React from "react";
import Image from "next/image";
import {
  ScrollReveal,
  ScrollRevealItem,
  ScrollRevealStagger,
} from "@/components/ui/scroll-reveal";
import { FiShield, FiHeart, FiStar, FiActivity } from "react-icons/fi";

const features = [
  {
    icon: <FiShield className="w-6 h-6" />,
    title: "Safe Environment",
    desc: "100% certified safety standard equipment.",
  },
  {
    icon: <FiActivity className="w-6 h-6" />,
    title: "Interactive Play",
    desc: "Designed to thrill every little explorer.",
  },
  {
    icon: <FiHeart className="w-6 h-6" />,
    title: "Parent's Lounge",
    desc: "Relax while watching your kids play safely.",
  },
  {
    icon: <FiStar className="w-6 h-6" />,
    title: "Exclusive Zones",
    desc: "Separated play areas for all age groups.",
  },
];

const ChildrenPlayZone = () => {
  return (
    <section className="relative overflow-hidden bg-white py-20 font-sans text-[#1a1a1a] md:py-32">
      <div className="maaleen-container">
        <div className="flex flex-col items-stretch gap-12 lg:flex-row lg:gap-24">
          <div className="flex w-full lg:w-1/2">
            <ScrollReveal
              className="group relative h-[450px] min-h-[500px] w-full overflow-hidden rounded-[40px] shadow-2xl md:h-[600px] lg:h-full"
              y={40}
            >
              <Image
                src="https://images.unsplash.com/photo-1566411520896-01e7ca4726af?q=80&w=2070&auto=format&fit=crop"
                alt="Outdoor Play"
                fill
                unoptimized
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              <div className="absolute bottom-10 left-10 z-20 hidden rounded-3xl border border-white/50 bg-white/90 p-6 shadow-xl backdrop-blur-md md:block">
                <p className="mb-1 text-2xl font-bold tracking-tighter text-primary">
                  Safe & Fun
                </p>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-600">
                  Premium Outdoor Experience
                </p>
              </div>
            </ScrollReveal>
          </div>

          <div className="flex w-full flex-col justify-center lg:w-1/2">
            <ScrollReveal y={32}>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-[2px] w-12 bg-primary" />
                <span className="text-sm font-bold uppercase tracking-[0.3em] text-secondary">
                  Outdoor Adventure
                </span>
              </div>

              <h2 className="mb-8 text-4xl font-bold uppercase leading-[1.1] tracking-tighter md:text-5xl">
                Children’s Outdoor <br />
                <span className="text-primary">Play Zone</span>
              </h2>

              <p className="mb-12 max-w-xl text-base font-medium leading-relaxed text-gray-500 md:text-lg">
                Giving your children the freedom to explore, learn, and grow in a
                naturally inspired environment designed for pure fun and maximum
                safety.
              </p>
            </ScrollReveal>

            <ScrollRevealStagger
              className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-2"
              stagger={0.12}
            >
              {features.map((feature) => (
                <ScrollRevealItem key={feature.title} y={24}>
                  <div className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-gray-50/50 p-5 transition-all duration-300 hover:bg-white hover:shadow-lg">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="mb-1 text-sm font-bold uppercase tracking-tight text-[#1a1a1a]">
                        {feature.title}
                      </h4>
                      <p className="text-xs leading-normal text-gray-400">
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                </ScrollRevealItem>
              ))}
            </ScrollRevealStagger>

            <ScrollReveal delay={0.1}>
              <button
                type="button"
                className="btn-secondary rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] shadow-xl shadow-black/10 transition-all duration-300 hover:-translate-y-1"
              >
                Explore The Play Zone
              </button>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChildrenPlayZone;
