"use client";
import React, { useState, useRef } from "react";
import { FaCalendarAlt } from "react-icons/fa";
import AnnimatedButton from "@/components/ui/annimation_button";
import LocationInput from "./location/location";
import {
  ScrollReveal,
  ScrollRevealItem,
  ScrollRevealStagger,
} from "@/components/ui/scroll-reveal";

// Reusable Location Input component import


const BookNowSection = ({ title = "Book Now!" }) => {
  const [selectedLocation, setSelectedLocation] = useState(""); // Location value
  const dateInputRef = useRef(null);

  return (
    <div className="grid grid-cols-1 gap-5 pt-6 sm:gap-8 md:pt-12">
      <div className="bg-white p-0">
        <ScrollReveal>
          <div className="w-full bg-[#C27D2A] py-2 text-center font-bold">
            <h1 className="text-2xl uppercase text-white sm:text-4xl">
              {title}
            </h1>
          </div>
        </ScrollReveal>

        <ScrollRevealStagger
          className="flex flex-col flex-wrap items-center justify-center gap-3 bg-black p-4 sm:flex-row sm:gap-4"
          stagger={0.12}
        >
          <ScrollRevealItem className="w-full sm:w-auto">
            <LocationInput
              selectedLocation={selectedLocation}
              setSelectedLocation={setSelectedLocation}
            />
          </ScrollRevealItem>

          <ScrollRevealItem className="mb-2 w-full sm:mb-0 sm:w-[300px]">
          <div className="relative flex flex-col gap-2">
            <label className="mb-1 text-white font-semibold uppercase text-xs sm:text-sm">
              Date
            </label>
            <div
              className="relative w-full flex items-center cursor-pointer"
              onClick={() => dateInputRef.current?.showPicker()}
            >
              <input
                type="date"
                ref={dateInputRef}
                className="w-full text-black bg-white px-2 sm:px-3 py-1 sm:py-2 border border-gray-300 text-sm cursor-pointer focus:outline-none appearance-none"
                onClick={() => dateInputRef.current?.showPicker()}
                onChange={() => dateInputRef.current?.blur()}
              />
              <FaCalendarAlt className="absolute text-[#C27D2A] right-2 sm:right-3" />
            </div>
          </div>
          </ScrollRevealItem>

          <ScrollRevealItem>
            <AnnimatedButton className="mt-3 px-4 py-1 text-sm sm:mt-0 sm:px-6 sm:py-2 sm:text-base md:mt-8">
              Book Now
            </AnnimatedButton>
          </ScrollRevealItem>
        </ScrollRevealStagger>
      </div>
    </div>
  );
};

export default BookNowSection;
