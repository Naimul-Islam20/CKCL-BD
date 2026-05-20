"use client";

import React from "react";
import { useRouter } from "next/navigation";
import {
  ScrollReveal,
  ScrollRevealItem,
  ScrollRevealStagger,
} from "@/components/ui/scroll-reveal";

export default function CustomPage() {
  const router = useRouter();

  const handleClick = () => {
    router.push("/target-page"); // এখানে যেই পেজে নিয়ে যেতে চাও সেই path
  };

  return (
    <div className="mx-auto grid max-w-[1330px] grid-cols-1 gap-2 px-4 pb-1 pt-4 sm:gap-6 sm:px-6 sm:pb-4 sm:pt-7 md:px-12 md:pb-5 md:pt-9 lg:px-16">
      <ScrollRevealStagger stagger={0.12}>
        <ScrollRevealItem>
          <h1 className="text-center text-2xl font-bold uppercase text-gray-900 sm:text-2xl md:text-4xl">
            EAT LIKE A KING!
          </h1>
        </ScrollRevealItem>

        <ScrollRevealItem>
          <p className="w-full text-justify text-sm text-gray-700 sm:text-base md:text-center md:text-lg">
            At Kingpin, great food and drinks are just as important as the fun. Our
            menu is packed with delicious options that’ll fuel you up after an
            intense game or keep the party going. From chef-crafted dishes to
            signature cocktails, we&apos;ve got something for everyone. So sit back, grab
            a drink, and enjoy – because great times are always better with great
            food.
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
              src="/home/kp-cocktail-menu-promotional-assets-website-image-block-01.jpg"
              alt="Kingpin cocktail menu"
              className="h-auto w-full object-contain"
            />
          </div>
        </ScrollRevealItem>
      </ScrollRevealStagger>
    </div>
  );
}



