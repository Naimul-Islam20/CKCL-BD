"use client";
import React from "react";
import Image from "next/image";
import { FiShoppingBag, FiArrowRight } from "react-icons/fi";
import {
  ScrollReveal,
  ScrollRevealItem,
  ScrollRevealStagger,
} from "@/components/ui/scroll-reveal";
import { HOME_NAV_SECTIONS } from "@/lib/scrollToSection";

const products = [
  {
    id: 1,
    title: "Kingpin Signature Hoodie",
    category: "Apparel",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=2070&auto=format&fit=crop",
    price: "$55.00",
    size: "lg",
  },
  {
    id: 2,
    title: "Digital Gift Experience",
    category: "Gifts",
    image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?q=80&w=2070&auto=format&fit=crop",
    price: "From $25.00",
    size: "md",
  },
  {
    id: 3,
    title: "Pro Series Bowling Ball",
    category: "Pro Gear",
    image: "https://images.unsplash.com/photo-1660129071363-d13390de351f?q=80&w=2070&auto=format&fit=crop",
    price: "$120.00",
    size: "sm",
  },
  {
    id: 4,
    title: "Gamer Tech Accessories",
    category: "Tech",
    image: "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?q=80&w=2071&auto=format&fit=crop",
    price: "$45.00",
    size: "sm",
  }
];

const ExperienceShop = () => {
  return (
    <section
      id={HOME_NAV_SECTIONS.shop}
      className="min-w-0 scroll-mt-24 overflow-hidden bg-white pb-10 pt-4 font-sans text-[#1a1a1a] md:pb-16 md:pt-6"
    >
      <div className="maaleen-container">
        <div className="mb-4 flex flex-col items-start justify-between gap-8 md:mb-8 md:flex-row md:items-end">
          <ScrollReveal>
            <h2 className="text-primary mb-4 text-xs font-bold uppercase tracking-[0.4em]">The Lifestyle</h2>
            <h3 className="text-2xl font-bold uppercase leading-tight tracking-tighter sm:text-3xl md:text-4xl">
              Experience <span className="text-primary">Shop</span>
            </h3>
          </ScrollReveal>
          
          <ScrollReveal delay={0.12} y={16} className="hidden md:flex items-center gap-4 group cursor-pointer">
            <span className="text-xs font-bold uppercase tracking-widest border-b-2 border-[#1a1a1a] pb-1">Visit Full Shop</span>
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 transition-colors duration-200 group-hover:bg-gray-200 group-hover:text-black">
              <FiArrowRight />
            </div>
          </ScrollReveal>
        </div>

        <ScrollRevealStagger
          className="grid auto-rows-auto grid-cols-2 gap-3 sm:gap-4 md:h-[560px] md:grid-cols-4 md:grid-rows-2"
          stagger={0.14}
          delayChildren={0.08}
        >
          <ScrollRevealItem y={32} className="relative col-span-2 h-[260px] cursor-pointer overflow-hidden bg-gray-100 group sm:h-[300px] md:col-span-2 md:row-span-2 md:h-auto">
            <Image src={products[0].image} alt={products[0].title} fill className="object-cover transition-transform duration-[2000ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105" sizes="(max-width: 768px) 100vw, 50vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 transition-opacity duration-1000 group-hover:opacity-100" />
            <div className="absolute inset-x-4 bottom-4 z-10 text-white sm:inset-x-6 sm:bottom-6 md:bottom-10 md:left-10">
              <span className="mb-3 inline-block bg-primary px-2 py-1 text-[9px] font-bold uppercase tracking-widest sm:mb-4 sm:px-3 sm:text-[10px]">{products[0].category}</span>
              <h4 className="mb-2 text-lg font-bold uppercase leading-none tracking-tighter transition-transform duration-1000 ease-out group-hover:translate-x-2 sm:mb-3 sm:text-xl md:text-4xl">{products[0].title}</h4>
              <p className="mb-4 text-sm font-bold opacity-80 sm:mb-6 sm:text-base md:text-lg">{products[0].price}</p>
              <button type="button" className="flex items-center gap-2 text-[10px] md:text-xs font-bold uppercase tracking-widest group/btn">
                Shop Now <FiArrowRight className="transition-transform duration-700 group-hover/btn:translate-x-2" />
              </button>
            </div>
          </ScrollRevealItem>

          <ScrollRevealItem y={32} className="relative col-span-2 h-[200px] cursor-pointer overflow-hidden bg-gray-200 group sm:h-[220px] md:col-span-2 md:row-span-1 md:h-auto">
            <Image src={products[1].image} alt={products[1].title} fill className="object-cover transition-transform duration-[2000ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105" sizes="(max-width: 768px) 100vw, 50vw" />
            <div className="absolute inset-0 bg-black/30 transition-all duration-1000 group-hover:bg-black/50" />
            <div className="absolute inset-x-4 bottom-4 z-10 flex items-end justify-between text-white md:inset-x-8 md:bottom-8">
              <div className="translate-y-0 transition-transform duration-700 group-hover:-translate-y-1">
                <h4 className="mb-1 text-sm font-bold uppercase sm:text-base md:text-2xl">{products[1].title}</h4>
                <p className="text-[10px] font-bold opacity-70 md:text-sm">{products[1].price}</p>
              </div>
              <div className="flex h-8 w-8 md:h-12 md:w-12 items-center justify-center rounded-full border border-white/20 backdrop-blur-sm transition-all duration-700 group-hover:bg-white group-hover:text-black">
                <FiShoppingBag className="w-3 h-3 md:w-5 md:h-5" />
              </div>
            </div>
          </ScrollRevealItem>

          <ScrollRevealItem y={32} className="relative col-span-1 h-[160px] cursor-pointer overflow-hidden bg-gray-100 group sm:h-[180px] md:col-span-1 md:row-span-1 md:h-auto">
            <Image src={products[2].image} alt={products[2].title} fill className="object-cover transition-transform duration-[2000ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105" sizes="(max-width: 768px) 50vw, 25vw" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-transparent opacity-100 transition-opacity duration-1000 group-hover:opacity-80" />
            <div className="absolute top-4 left-4 z-10 text-white md:top-6 md:left-6">
              <h4 className="text-[11px] md:text-[13px] font-bold uppercase leading-tight mb-1 transition-colors duration-500 group-hover:text-primary">{products[2].title}</h4>
              <p className="text-[9px] md:text-[11px] font-bold opacity-90">{products[2].price}</p>
            </div>
          </ScrollRevealItem>

          <ScrollRevealItem y={32} className="relative col-span-1 h-[160px] cursor-pointer overflow-hidden bg-[#1a1a1a] group sm:h-[180px] md:col-span-1 md:row-span-1 md:h-auto">
            <Image src={products[3].image} alt={products[3].title} fill className="object-cover opacity-50 transition-transform duration-[2000ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-110 group-hover:opacity-70" sizes="(max-width: 768px) 50vw, 25vw" />
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-3 text-center md:p-4">
              <h4 className="mb-2 text-xs font-bold uppercase leading-none tracking-tight text-white transition-transform duration-700 group-hover:scale-105 sm:text-sm md:text-lg">{products[3].title}</h4>
              <span className="text-primary mt-2 md:mt-4 inline-block translate-y-4 border border-primary px-3 py-1.5 text-[8px] font-bold uppercase tracking-widest opacity-0 transition-all duration-1000 group-hover:translate-y-0 group-hover:opacity-100 md:px-4 md:py-2 md:text-[10px]">
                View Details
              </span>
            </div>
          </ScrollRevealItem>
        </ScrollRevealStagger>

        <ScrollReveal className="mt-10 flex md:hidden items-center justify-center gap-4 group cursor-pointer">
          <span className="text-xs font-bold uppercase tracking-widest border-b-2 border-[#1a1a1a] pb-1">Visit Full Shop</span>
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 transition-colors duration-200 group-hover:bg-gray-200 group-hover:text-black">
            <FiArrowRight />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ExperienceShop;
