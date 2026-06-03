import { Suspense } from "react";
import BookPage from "@/components/sections/book/booking";
import CustomPage from "@/components/sections/custom/custom";
import HomeHashScroll from "@/components/home/home-hash-scroll";

import HeroSection from "@/components/sections/hero/hero";

import EatsDrinks from "@/components/sections/eats/eats-drinks";
import Attractions from "@/components/sections/attractions/attractions";
import ReserveLane from "@/components/sections/reserve-lane/reserve-lane";
import SummerPass from "@/components/sections/summer-pass/summer-pass";
import DiningTeaser from "@/components/sections/dining/dining-teaser";
import RoyalPage from "@/components/sections/royal/royal";
import Rewards from "@/components/sections/rewards/rewards";
import ExperienceShop from "@/components/sections/shop/experience-shop";
export default function Home() {
  return (
    <main className="min-w-0 overflow-x-clip">
      <HomeHashScroll />
      <HeroSection />
      <ReserveLane />

      <EatsDrinks />
      <Attractions />
      <SummerPass />
      <ExperienceShop />
      <Suspense fallback={null}>
        <Rewards />
      </Suspense>
      {/* <DiningTeaser /> */}

      {/* 
      <BookPage />
      <CustomPage />
      <RoyalPage /> 
      */}
    </main>
  );
}
