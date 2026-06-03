"use client";
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  ScrollReveal,
  ScrollRevealItem,
  ScrollRevealStagger,
} from "@/components/ui/scroll-reveal";
import { Navigation, Autoplay, Pagination } from "swiper/modules";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { HOME_NAV_SECTIONS } from "@/lib/scrollToSection";

const DEFAULT_MENU_IMAGE =
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80&auto=format&fit=crop";

const brandDataRaw = [
  {
    title: "Cruncho",
    menu: ["Loaded Nachos", "Crispy Chicken Bites", "Cheese Fries", "Spicy Wings", "Onion Rings", "Snack Platter"],
  },
  {
    title: "Pizza & More",
    menu: ["Margherita Pizza", "Pepperoni Feast", "BBQ Chicken Pizza", "Four Cheese Slice", "Garlic Bread", "Veggie Supreme"],
  },
  {
    title: "Masala Chawk",
    menu: ["Butter Chicken", "Chicken Biryani", "Paneer Tikka", "Mutton Korma", "Dal Makhani", "Garlic Naan"],
  },
  {
    title: "Station Omega3",
    menu: ["Grilled Salmon", "Fish & Chips", "Omega Bowl", "Seafood Pasta", "Prawn Tempura", "Lemon Herb Fish"],
  },
  {
    title: "Tokyo Corner",
    menu: ["Chicken Ramen", "Salmon Sushi Roll", "Katsu Curry", "Gyoza Platter", "Teriyaki Bowl", "Miso Soup"],
  },
  {
    title: "Juice Vibes",
    menu: ["Mango Splash", "Berry Blast", "Green Detox", "Tropical Punch", "Citrus Cooler", "Watermelon Fresh"],
  },
  {
    title: "Waffle Time & Gourmet Burger",
    menu: ["Classic Waffle", "Chocolate Waffle", "Gourmet Beef Burger", "Chicken Burger", "Loaded Fries", "Milkshake"],
  },
  {
    title: "Thai Bean",
    menu: ["Pad Thai", "Green Curry", "Tom Yum Soup", "Thai Fried Rice", "Spring Rolls", "Basil Chicken"],
  },
  {
    title: "Turkish Delight",
    menu: ["Doner Kebab", "Lamb Shawarma", "Turkish Pide", "Hummus Plate", "Baklava", "Grilled Kofta"],
  },
  {
    title: "Runcha",
    menu: ["Breakfast Platter", "Avocado Toast", "Pancake Stack", "Eggs Benedict", "Fresh Fruit Bowl", "Brunch Combo"],
  },
  {
    title: "Polar Ice-cream",
    menu: ["Vanilla Scoop", "Chocolate Sundae", "Strawberry Cone", "Mango Sorbet", "Cookies & Cream", "Ice Cream Float"],
  },
].map((brand) => ({
  title: brand.title,
  menu: brand.menu.map((title) => ({
    title,
    image: DEFAULT_MENU_IMAGE,
  })),
}));

const brandData = brandDataRaw;

const EatsDrinks = () => {
  const [activeTab, setActiveTab] = useState(0);
  const activeBrand = brandData[activeTab];

  return (
    <section
      id={HOME_NAV_SECTIONS.eatDrink}
      className="min-w-0 scroll-mt-24 overflow-hidden bg-white pb-0 pt-4 font-sans md:pb-0 md:pt-12"
    >
      <div className="maaleen-container">
        <ScrollReveal className="mb-2 text-center md:mb-4">
          <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.4em] text-secondary">
            Authentic Service
          </h2>
          <h3 className="text-2xl font-bold uppercase leading-tight text-primary sm:text-3xl md:text-4xl">
            Eats & Drinks
          </h3>
        </ScrollReveal>
      </div>

      <div className="relative w-full min-w-0 overflow-hidden pb-10 pt-6 md:pb-14 md:pt-8">
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80&auto=format&fit=crop)",
          }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 bg-black/60"
          aria-hidden
        />
        <div className="relative z-10 maaleen-container">
          {/* Brand tabs */}
          <ScrollRevealStagger
            className="-mx-1 mb-6 flex flex-wrap items-center justify-center gap-2 px-1 sm:justify-start sm:gap-3 md:mb-8"
            stagger={0.12}
          >
            {brandData.map((brand, index) => (
              <ScrollRevealItem key={brand.title} y={16}>
                <button
                  type="button"
                  onClick={() => setActiveTab(index)}
                  className={`rounded-lg border px-3 py-2 text-[10px] font-bold uppercase tracking-wider transition-all duration-300 sm:px-4 sm:py-2.5 sm:text-xs md:text-sm ${
                    activeTab === index
                      ? "border-primary bg-primary text-white"
                      : "border-gray-200 bg-white text-secondary hover:border-primary"
                  }`}
                >
                  {brand.title}
                </button>
              </ScrollRevealItem>
            ))}
          </ScrollRevealStagger>

          {/* Menu slider for active brand */}
          <div className="relative">
            <div className="pointer-events-none absolute left-0 right-0 top-1/2 z-20 flex -translate-y-1/2 justify-between px-2 sm:px-6 lg:px-2">
              <button
                type="button"
                className="eats-prev pointer-events-auto group flex h-8 w-8 items-center justify-center rounded-full border border-gray-100 bg-white/90 text-primary shadow-md transition-colors duration-200 hover:border-primary hover:bg-white sm:h-12 sm:w-12"
              >
                <FiChevronLeft className="h-5 w-5 transition-transform group-hover:-translate-x-0.5 sm:h-6 sm:w-6" />
              </button>
              <button
                type="button"
                className="eats-next pointer-events-auto group flex h-8 w-8 items-center justify-center rounded-full border border-gray-100 bg-white/90 text-primary shadow-md transition-colors duration-200 hover:border-primary hover:bg-white sm:h-12 sm:w-12"
              >
                <FiChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 sm:h-6 sm:w-6" />
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeBrand.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              >
                <Swiper
                  modules={[Navigation, Autoplay, Pagination]}
                  spaceBetween={12}
                  slidesPerView={2}
                  autoplay={{ delay: 5000, disableOnInteraction: false }}
                  pagination={{ clickable: true, el: "#eats-menu-pagination" }}
                  navigation={{ prevEl: ".eats-prev", nextEl: ".eats-next" }}
                  breakpoints={{
                    640: { slidesPerView: 2, spaceBetween: 16 },
                    1024: { slidesPerView: 4, spaceBetween: 20 },
                  }}
                  className="eats-swiper !pb-0"
                >
              {activeBrand.menu.map((item, index) => (
                <SwiperSlide
                  key={`${activeBrand.title}-${item.title}-${index}`}
                >
                  <motion.div
                    className="flex h-full flex-col"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.95,
                      delay: index * 0.14,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <div className="relative mb-2 h-32 overflow-hidden rounded-lg border border-gray-100 sm:mb-3 sm:h-48 md:h-56 lg:h-64">
                      <img
                        src={item.image || DEFAULT_MENU_IMAGE}
                        alt={item.title}
                        className="h-full w-full rounded-lg object-cover"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = DEFAULT_MENU_IMAGE;
                        }}
                      />
                    </div>

                    <div className="flex flex-col">
                      <h4 className="mb-1 line-clamp-2 text-[11px] font-semibold uppercase leading-tight text-white sm:mb-2 sm:text-base md:text-lg lg:text-xl">
                        {item.title}
                      </h4>
                      <p className="line-clamp-1 hidden text-sm leading-5 text-white sm:block">
                        {item.description ??
                          `Enjoy ${item.title} — fresh flavors served hot at your table.`}
                      </p>
                    </div>
                  </motion.div>
                </SwiperSlide>
              ))}
                </Swiper>
              </motion.div>
            </AnimatePresence>
          </div>

          <div
            id="eats-menu-pagination"
            className="eats-pagination relative z-30 mt-6 flex min-h-[12px] w-full items-center justify-center gap-2 md:mt-8"
          />
        </div>
      </div>

      <style>{`
        .eats-swiper {
          padding-bottom: 0 !important;
        }
        .eats-swiper .swiper-wrapper {
          align-items: flex-start;
        }

        .eats-pagination.swiper-pagination-horizontal {
          position: relative !important;
          bottom: auto !important;
          left: auto !important;
          width: 100% !important;
        }

        #eats-menu-pagination .swiper-pagination-bullet { 
          width: 6px !important; 
          height: 6px !important; 
          opacity: 0.5 !important; 
          background: #fff !important;
          border-radius: 9999px !important; 
          transition: all 0.3s ease-in-out; 
          margin: 0 4px !important; 
        }
        @media (min-width: 1024px) { 
          #eats-menu-pagination .swiper-pagination-bullet { 
            width: 10px !important; 
            height: 10px !important; 
          } 
        }
        #eats-menu-pagination .swiper-pagination-bullet-active { 
          width: 24px !important; 
          opacity: 1 !important; 
          background: #fff !important; 
          border-radius: 9999px !important;
        }
        @media (min-width: 1024px) { 
          #eats-menu-pagination .swiper-pagination-bullet-active { 
            width: 32px !important; 
          } 
        }
        
        .eats-prev.swiper-button-disabled,
        .eats-next.swiper-button-disabled {
          opacity: 0.3;
          cursor: not-allowed;
          pointer-events: none;
        }
      `}</style>
    </section>
  );
};

export default EatsDrinks;
