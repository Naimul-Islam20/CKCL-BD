"use client";
import React from "react";
import { FiSend } from "react-icons/fi";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const Newsletter = () => {
  return (
    <section className="overflow-hidden border-t border-white/5 bg-[#1a1a1a] py-6 font-sans text-white md:py-8">
      <div className="maaleen-container">
        <div className="flex flex-col items-center justify-between gap-10 px-4 lg:flex-row">
          <ScrollReveal className="text-center lg:max-w-xl lg:text-left" delay={0}>
            <h2 className="mb-1 text-2xl font-bold uppercase leading-tight tracking-tighter md:text-3xl">
              Be the first <span className="text-primary">to know</span>
            </h2>
            <p className="text-[10px] font-semibold uppercase leading-relaxed tracking-[0.2em] text-gray-400 opacity-80 md:text-[12px]">
              Enter your email for exclusive rewards, special discounts, and more!
            </p>
          </ScrollReveal>

          <ScrollReveal className="w-full lg:max-w-xl" delay={0.12}>
            <form className="group flex flex-row gap-0">
              <input
                type="email"
                placeholder="YOUR EMAIL ADDRESS"
                className="w-full flex-grow rounded-none border-none bg-[#2a2a2a] px-4 py-4 text-[10px] font-bold tracking-widest text-white outline-none transition-all placeholder:text-gray-500 focus:bg-[#333333] md:px-6"
                required
              />
              <button
                type="submit"
                className="btn-primary flex shrink-0 items-center justify-center gap-2 rounded-none px-6 py-4 text-[10px] font-bold uppercase tracking-[0.2em] md:px-10"
              >
                Join <FiSend className="h-4 w-4" />
              </button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
