"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import AnimatedButton from "@/components/ui/annimation_button";
import { FiShield, FiActivity, FiHeart, FiStar } from "react-icons/fi";
import Link from "next/link";

export default function SummerPass() {
  return (
    <section className="bg-white py-6 md:py-16 border-t border-gray-100 overflow-hidden">
      <div className="maaleen-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch overflow-hidden rounded-lg bg-primary">
          <div className="relative order-1 h-[250px] min-h-[250px] overflow-hidden bg-gray-200 lg:order-2 lg:h-auto">
            <Image
              src="/Play.jpg"
              alt="Children's Outdoor Play Zone"
              fill
              unoptimized
              className="object-cover transition-transform duration-700"
            />
          </div>

          {/* Left Content */}
          <div className="flex flex-col space-y-4 p-4 md:p-8 lg:p-10 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            >
              <h2 className="mb-4 text-xl font-bold uppercase leading-tight tracking-tighter text-white sm:text-2xl md:text-4xl">
                Children’s Outdoor <br /> Play Zone
              </h2>


              <p className="text-white text-base md:text-lg font-bold leading-relaxed max-w-xl mb-8 opacity-90">
                Giving your children the freedom to explore, learn, and grow in a naturally inspired environment designed for pure fun and maximum safety.
              </p>

              {/* Play Zone Features Grid */}
              <div className="grid grid-cols-2 md:grid-cols-2 gap-x-4 gap-y-8 mb-10">
                <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-3 md:gap-4">
                  <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/10 flex items-center justify-center text-white shrink-0">
                    <FiShield className="w-4 h-4 md:w-5 md:h-5" />
                  </div>
                  <div>
                    <h4 className="text-[#1a1a1a] font-bold uppercase tracking-tight text-[10px] md:text-lg mb-1 leading-none">Safe Environment</h4>
                    <p className="text-white text-[8px] md:text-xs font-medium opacity-90 leading-tight">100% certified safety standard equipment.</p>
                  </div>
                </div>
                <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-3 md:gap-4">
                  <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/10 flex items-center justify-center text-white shrink-0">
                    <FiActivity className="w-4 h-4 md:w-5 md:h-5" />
                  </div>
                  <div>
                    <h4 className="text-[#1a1a1a] font-bold uppercase tracking-tight text-[10px] md:text-lg mb-1 leading-none">Interactive Play</h4>
                    <p className="text-white text-[8px] md:text-xs font-medium opacity-90 leading-tight">Designed to thrill every little explorer.</p>
                  </div>
                </div>
                <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-3 md:gap-4">
                  <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/10 flex items-center justify-center text-white shrink-0">
                    <FiHeart className="w-4 h-4 md:w-5 md:h-5" />
                  </div>
                  <div>
                    <h4 className="text-[#1a1a1a] font-bold uppercase tracking-tight text-[10px] md:text-lg mb-1 leading-none">Parent's Lounge</h4>
                    <p className="text-white text-[8px] md:text-xs font-medium opacity-90 leading-tight">Relax while watching your kids play safely.</p>
                  </div>
                </div>
                <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-3 md:gap-4">
                  <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/10 flex items-center justify-center text-white shrink-0">
                    <FiStar className="w-4 h-4 md:w-5 md:h-5" />
                  </div>
                  <div>
                    <h4 className="text-[#1a1a1a] font-bold uppercase tracking-tight text-[10px] md:text-lg mb-1 leading-none">Exclusive Zones</h4>
                    <p className="text-white text-[8px] md:text-xs font-medium opacity-90 leading-tight">Separated play areas for all age groups.</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start space-y-6">
                <AnimatedButton
                  variant="secondary"
                  className="btn-secondary !w-fit !self-start !rounded-lg !px-4 !py-2 !text-white hover:!text-white"
                >
                  Explore The Play Zone
                </AnimatedButton>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
