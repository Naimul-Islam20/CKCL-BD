"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FiShoppingBag, FiArrowRight } from "react-icons/fi";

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
    image: "https://images.unsplash.com/photo-1549463514-6fd42817290d?q=80&w=2070&auto=format&fit=crop",
    price: "From $25.00",
    size: "md",
  },
  {
    id: 3,
    title: "Pro Series Bowling Ball",
    category: "Pro Gear",
    image: "https://images.unsplash.com/photo-1629713014426-10360a40236a?q=80&w=2070&auto=format&fit=crop",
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
  // Ultra smooth easing curve
  const smoothEase = [0.22, 1, 0.36, 1];

  return (
    <section className="overflow-hidden bg-white pb-10 pt-4 font-sans text-[#1a1a1a] md:pb-16 md:pt-6">
      <div className="maaleen-container">
        {/* Header Area */}
        <div className="mb-4 flex flex-col items-start justify-between gap-8 md:mb-8 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: smoothEase }}
          >
            <h2 className="text-primary text-xs font-bold uppercase tracking-[0.4em] mb-4">The Lifestyle</h2>
            <h3 className="text-2xl font-bold uppercase leading-tight tracking-tighter sm:text-3xl md:text-4xl">
              Experience <span className="text-primary">Shop</span>
            </h3>
          </motion.div>
          
          <motion.div
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 1.2, delay: 0.3, ease: smoothEase }}
             className="hidden md:flex items-center gap-4 group cursor-pointer"
          >
            <span className="text-xs font-bold uppercase tracking-widest border-b-2 border-[#1a1a1a] pb-1">Visit Full Shop</span>
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 transition-colors duration-200 group-hover:bg-gray-200 group-hover:text-black">
              <FiArrowRight />
            </div>
          </motion.div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid h-auto grid-cols-2 gap-3 md:h-[560px] md:grid-cols-4 md:grid-rows-2">
          
          {/* Item 1: Large Hoodie */}
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.99 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: smoothEase }}
            className="relative col-span-2 h-[300px] cursor-pointer overflow-hidden bg-gray-100 group md:col-span-2 md:row-span-2 md:h-auto"
          >
            <Image src={products[0].image} alt={products[0].title} fill className="object-cover transition-transform duration-[2000ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-1000" />
            <div className="absolute inset-x-6 bottom-6 md:bottom-10 md:left-10 text-white z-10">
              <span className="text-[10px] uppercase font-bold tracking-widest bg-primary px-3 py-1 mb-4 inline-block">{products[0].category}</span>
              <h4 className="mb-3 translate-x-0 text-xl font-bold uppercase leading-none tracking-tighter transition-transform duration-1000 ease-out group-hover:translate-x-2 md:text-4xl">{products[0].title}</h4>
              <p className="text-base md:text-lg font-bold opacity-80 mb-6">{products[0].price}</p>
              <button className="flex items-center gap-2 text-[10px] md:text-xs font-bold uppercase tracking-widest group/btn">
                Shop Now <FiArrowRight className="group-hover/btn:translate-x-2 transition-transform duration-700" />
              </button>
            </div>
          </motion.div>

          {/* Item 2: Gift Cards */}
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.99 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, delay: 0.2, ease: smoothEase }}
            className="relative col-span-2 h-[180px] cursor-pointer overflow-hidden bg-gray-200 group md:col-span-2 md:row-span-1 md:h-auto"
          >
            <Image src={products[1].image} alt={products[1].title} fill className="object-cover transition-transform duration-[2000ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-all duration-1000" />
            <div className="absolute inset-x-4 bottom-4 md:inset-x-8 md:bottom-8 flex justify-between items-end text-white z-10">
              <div className="translate-y-0 group-hover:-translate-y-1 transition-transform duration-700">
                <h4 className="text-base md:text-2xl font-bold uppercase mb-1">{products[1].title}</h4>
                <p className="text-[10px] md:text-sm font-bold opacity-70">{products[1].price}</p>
              </div>
              <div className="w-8 h-8 md:w-12 md:h-12 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-sm group-hover:bg-white group-hover:text-black transition-all duration-700">
                <FiShoppingBag className="w-3 h-3 md:w-5 md:h-5" />
              </div>
            </div>
          </motion.div>

          {/* Item 3: Pro Gear */}
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.99 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, delay: 0.4, ease: smoothEase }}
            className="relative col-span-1 h-[150px] cursor-pointer overflow-hidden bg-gray-100 group md:col-span-1 md:row-span-1 md:h-auto"
          >
            <Image src={products[2].image} alt={products[2].title} fill className="object-cover transition-transform duration-[2000ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-transparent opacity-100 group-hover:opacity-80 transition-opacity duration-1000" />
            <div className="absolute top-4 left-4 md:top-6 md:left-6 text-white z-10">
              <h4 className="text-[11px] md:text-[13px] font-bold uppercase leading-tight mb-1 group-hover:text-primary transition-colors duration-500">{products[2].title}</h4>
              <p className="text-[9px] md:text-[11px] font-bold opacity-90">{products[2].price}</p>
            </div>
          </motion.div>

          {/* Item 4: Gamer Tech */}
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.99 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, delay: 0.6, ease: smoothEase }}
            className="relative col-span-1 h-[150px] cursor-pointer overflow-hidden bg-[#1a1a1a] group md:col-span-1 md:row-span-1 md:h-auto"
          >
            <Image src={products[3].image} alt={products[3].title} fill className="object-cover opacity-50 transition-transform duration-[2000ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-110 group-hover:opacity-70" />
            <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-2 md:p-4 z-10">
              <h4 className="text-white text-sm md:text-lg font-bold uppercase tracking-tight mb-2 leading-none group-hover:scale-105 transition-transform duration-700">{products[3].title}</h4>
              <span className="text-primary text-[8px] md:text-[10px] font-bold uppercase tracking-widest border border-primary px-3 md:px-4 py-1.5 md:py-2 mt-2 md:mt-4 inline-block opacity-0 group-hover:opacity-100 transition-all duration-1000 transform translate-y-4 group-hover:translate-y-0">
                View Details
              </span>
            </div>
          </motion.div>

        </div>

        {/* Mobile View Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: smoothEase }}
          className="flex md:hidden items-center justify-center gap-4 mt-10 group cursor-pointer"
        >
          <span className="text-xs font-bold uppercase tracking-widest border-b-2 border-[#1a1a1a] pb-1">Visit Full Shop</span>
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 transition-colors duration-200 group-hover:bg-gray-200 group-hover:text-black">
            <FiArrowRight />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceShop;
