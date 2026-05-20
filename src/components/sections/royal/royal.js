"use client";
import React from "react";
import DynamicTitle from "@/components/ui/TitleText";

import CustomTwoPage from "../custom/customTwo";
import ReusableGalleryPage from "@/components/common/gallary";
import RoyalS from "./royalS";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export default function GalleryPage() {
  const images = [
    {
      id: 1,
      src: "/home/deals2.jpg",
      title: "$29 parties",
      subtitle: "Kids Bronze Parties",
      desc: "Enjoy the best kids bronze parties with fun and games! Have a delicious meal and enjoy our fun activities!",
    },
    {
      id: 2,
      src: "/home/deals2.jpg",
      title: "Eat and Play",
      subtitle: "Spend $65 and Get 20",
      desc: "Have a delicious meal and enjoy our fun activities!",
    },
    {
      id: 3,
      src: "/home/deals3.jpg",
      title: "New Drinks Menu",
      subtitle: "Sip Royal",
      desc: "Try our latest drinks menu and refresh yourself!",
    },
  ];

  return (
    <main className="bg-white max-w-[1330px] mx-auto px-4 sm:px-6 md:px-12 lg:px-16 ">
      {/* Page Title */}
      <ScrollReveal className="pb-3">
        <DynamicTitle
          blackText="deals and specials"
          redText=""
          className="uppercase"
        />
      </ScrollReveal>

      <ReusableGalleryPage images={images} />

      {/* Extra Sections */}
      <CustomTwoPage />
      <RoyalS />
    </main>
  );
}
