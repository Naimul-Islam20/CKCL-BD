"use client";

import React from "react";
import { useRouter } from "next/navigation";
import {
  ScrollRevealItem,
  ScrollRevealStagger,
} from "@/components/ui/scroll-reveal";

export default function CustomTwoPage() {
  const router = useRouter();

  const handleClick = () => {
    router.push("/target-page"); // এখানে যেই পেজে নিয়ে যেতে চাও সেই path
  };

  return (
    <ScrollRevealStagger className="grid grid-cols-1 gap-2 pb-2 pt-1 sm:gap-6 sm:pt-3 md:pb-3 md:pt-4" stagger={0.12}>
      <ScrollRevealItem>
        <h1 className="pt-4 text-center text-2xl font-bold uppercase text-gray-900 sm:text-2xl md:text-4xl">
          Celebrate like royal!
        </h1>
      </ScrollRevealItem>

      <ScrollRevealItem>
        <p className="w-full text-justify text-sm text-gray-700 sm:text-base md:text-center md:text-lg">
          Looking for the perfect place to host your next celebration or event?
          Kingpin has you covered! From birthdays and parties to corporate events
          and team-building, we offer custom packages, great food, and
          state-of-the-art entertainment. Let us handle the details so you can
          focus on the fun.
        </p>
      </ScrollRevealItem>

      <ScrollRevealItem y={32}>
        <div
          onClick={handleClick}
          onKeyDown={(e) => e.key === "Enter" && handleClick()}
          role="button"
          tabIndex={0}
          className="w-full cursor-pointer overflow-hidden"
        >
          <img
            src="/home/gc-desktop.gif"
            alt="Celebrate at Kingpin"
            className="h-auto w-full object-contain"
          />
        </div>
      </ScrollRevealItem>
    </ScrollRevealStagger>
  );
}
