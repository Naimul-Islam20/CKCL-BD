"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown } from "react-icons/fa";
import AnimatedButton from "@/components/ui/annimation_button";
import {
  ScrollReveal,
  ScrollRevealItem,
  ScrollRevealStagger,
} from "@/components/ui/scroll-reveal";
import { RESERVE_SECTIONS, scrollToSection } from "@/lib/scrollToSection";

const reserveDropdownItemClass = (active) =>
  `block w-full py-2.5 px-4 text-left text-[15px] font-normal tracking-wide transition-[background-color] duration-200 outline-none ${
    active ? "bg-primary text-white" : "text-white/90 hover:bg-white/10 hover:text-white"
  }`;

export default function ReserveLane() {
  const [phoneDining, setPhoneDining] = useState("");
  const [phoneEvent, setPhoneEvent] = useState("");
  const [guestsDining, setGuestsDining] = useState(4);
  const [guestsEvent, setGuestsEvent] = useState(4);
  const [isGuestDiningOpen, setIsGuestDiningOpen] = useState(false);
  const [isGuestEventOpen, setIsGuestEventOpen] = useState(false);
  const [isEventTypeOpen, setIsEventTypeOpen] = useState(false);
  const [isResTypeOpen, setIsResTypeOpen] = useState(false);
  const [dateDining, setDateDining] = useState("");
  const [dateEvent, setDateEvent] = useState("");
  const [eventType, setEventType] = useState("");
  const [resType, setResType] = useState("Private Dining Suite");
  const guestDiningRef = useRef(null);
  const guestEventRef = useRef(null);
  const eventTypeRef = useRef(null);
  const resTypeRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        guestDiningRef.current &&
        !guestDiningRef.current.contains(event.target)
      ) {
        setIsGuestDiningOpen(false);
      }
      if (
        guestEventRef.current &&
        !guestEventRef.current.contains(event.target)
      ) {
        setIsGuestEventOpen(false);
      }
      if (
        eventTypeRef.current &&
        !eventTypeRef.current.contains(event.target)
      ) {
        setIsEventTypeOpen(false);
      }
      if (resTypeRef.current && !resTypeRef.current.contains(event.target)) {
        setIsResTypeOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const scrollFromHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (!Object.values(RESERVE_SECTIONS).includes(hash)) return;

      const attempt = (retries = 0) => {
        if (scrollToSection(hash) || retries >= 12) return;
        setTimeout(() => attempt(retries + 1), 80);
      };

      requestAnimationFrame(() => attempt());
    };

    scrollFromHash();
    window.addEventListener("hashchange", scrollFromHash);
    return () => window.removeEventListener("hashchange", scrollFromHash);
  }, []);

  return (
    <section className="w-full min-w-0 overflow-x-clip border-t border-gray-200 bg-white pt-3 pb-0 md:pt-4 md:pb-0">
      <div className="grid min-w-0 grid-cols-1 gap-3 md:gap-4 lg:grid-cols-2">
        {/* Private Dining */}
        <div
          id={RESERVE_SECTIONS.privateDining}
          className="flex min-w-0 flex-col gap-3 scroll-mt-24 bg-secondary px-4 py-5 text-white sm:px-6 sm:py-6 md:gap-4 md:px-8 md:py-7 lg:px-12 lg:py-8 xl:px-16"
        >
          <ScrollReveal>
            <h2 className="w-full text-center text-lg font-bold uppercase tracking-wide text-white sm:text-xl sm:tracking-widest md:text-2xl lg:text-3xl">
              Private Dining
            </h2>
          </ScrollReveal>

          <ScrollRevealStagger className="flex w-full flex-col gap-3 md:gap-4">
              <ScrollRevealItem y={20}>
              <div className="relative group">
                <div className="relative flex h-[50px] items-center justify-center rounded-none border-2 border-white/50 bg-transparent px-4 md:h-[60px] md:px-6">
                  <input
                    type="tel"
                    placeholder="Enter Your Phone Number"
                    aria-label="Phone number"
                    className="w-full bg-transparent text-center text-sm font-bold text-white outline-none placeholder:text-white/50 md:text-base"
                    value={phoneDining}
                    onChange={(e) => setPhoneDining(e.target.value)}
                  />
                </div>
              </div>
              </ScrollRevealItem>

              <ScrollRevealItem y={20}>
              <div ref={resTypeRef}>
                <div className="relative group">
                  <button
                    type="button"
                    aria-label="Reservation type"
                    aria-expanded={isResTypeOpen}
                    onClick={() => setIsResTypeOpen(!isResTypeOpen)}
                    className="flex h-[50px] w-full items-center justify-between rounded-none border-2 border-white/50 bg-transparent px-5 text-sm font-bold text-white transition-colors focus:border-primary md:h-[60px] md:px-6 md:text-base"
                  >
                    <span className="min-w-0 flex-1 truncate text-center text-sm font-bold text-white md:text-base">
                      {resType}
                    </span>
                    <FaChevronDown
                      className={`shrink-0 text-[11px] text-white transition-transform duration-300 ${isResTypeOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  <AnimatePresence>
                    {isResTypeOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 right-0 top-full z-50 w-full pt-2"
                      >
                        <div className="overflow-hidden rounded-lg border border-white bg-black shadow-2xl">
                          <div className="flex flex-col divide-y divide-white/15">
                            {[
                              "Private Dining Suite",
                              "Private Family Dining",
                              "VIP Lounge Reservation",
                            ].map((type) => (
                              <button
                                key={type}
                                type="button"
                                onClick={() => {
                                  setResType(type);
                                  setIsResTypeOpen(false);
                                }}
                                className={reserveDropdownItemClass(resType === type)}
                              >
                                {type}
                              </button>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
              </ScrollRevealItem>

              <ScrollRevealItem y={20}>
              <div ref={guestDiningRef}>
                <div className="relative">
                  <button
                    type="button"
                    aria-label="Number of guests"
                    onClick={() => setIsGuestDiningOpen(!isGuestDiningOpen)}
                    className="flex h-[50px] w-full items-center justify-between rounded-none border-2 border-white/50 bg-transparent px-4 text-sm font-bold text-white transition-colors focus:border-primary md:h-[60px] md:px-6 md:text-base"
                  >
                    <span className="min-w-0 flex-1 truncate text-center text-sm font-bold text-white md:text-base">
                      {guestsDining} {guestsDining === 1 ? "Guest" : "Guests"}
                    </span>
                    <FaChevronDown
                      className={`shrink-0 text-[11px] text-white transition-transform duration-300 ${isGuestDiningOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  <AnimatePresence>
                    {isGuestDiningOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 right-0 top-full z-50 w-full pt-2"
                      >
                        <div className="overflow-hidden rounded-lg border border-white bg-black shadow-2xl">
                          <div className="custom-scrollbar max-h-[240px] overflow-y-auto">
                            <div className="flex flex-col divide-y divide-white/15">
                              {[...Array(10)].map((_, i) => (
                                <button
                                  key={i + 1}
                                  type="button"
                                  onClick={() => {
                                    setGuestsDining(i + 1);
                                    setIsGuestDiningOpen(false);
                                  }}
                                  className={reserveDropdownItemClass(
                                    guestsDining === i + 1
                                  )}
                                >
                                  {i + 1} {i + 1 === 1 ? "Guest" : "Guests"}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
              </ScrollRevealItem>

              <ScrollRevealItem y={20}>
              <div className="relative">
                <label className="group relative flex h-[50px] cursor-pointer items-center justify-center rounded-none border-2 border-white/50 bg-transparent px-4 text-center transition-colors hover:border-primary md:h-[60px]">
                  <div className="w-full text-center">
                    {dateDining ? (
                      <span className="text-xs font-bold text-white md:text-sm">
                        {dateDining}
                      </span>
                    ) : (
                      <span className="text-xs font-bold uppercase tracking-widest text-white/50 md:text-sm">
                        Select Date
                      </span>
                    )}
                  </div>
                  <input
                    type="date"
                    aria-label="Date"
                    className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                    onChange={(e) => setDateDining(e.target.value)}
                    value={dateDining}
                    onClick={(e) => {
                      try {
                        e.target.showPicker();
                      } catch (err) {
                        /* noop */
                      }
                    }}
                  />
                </label>
              </div>
              </ScrollRevealItem>

              <ScrollRevealItem y={20}>
              <AnimatedButton className="!h-[52px] !w-full !rounded-none !bg-white !px-3 !text-secondary !shadow-none transition-colors duration-200 hover:!bg-gray-200 hover:!text-secondary md:!h-[58px] md:!px-4">
                <span className="whitespace-nowrap text-sm font-bold uppercase tracking-widest md:text-base">
                  Private Dining
                </span>
              </AnimatedButton>
              </ScrollRevealItem>
          </ScrollRevealStagger>
        </div>

        {/* Book an Event */}
        <div
          id={RESERVE_SECTIONS.bookEvent}
          className="flex min-w-0 flex-col gap-3 scroll-mt-24 bg-primary px-4 py-5 text-white sm:px-6 sm:py-6 md:gap-4 md:px-8 md:py-7 lg:px-12 lg:py-8 xl:px-16"
        >
          <ScrollReveal>
            <h2 className="w-full text-center text-lg font-bold uppercase tracking-wide text-white sm:text-xl sm:tracking-widest md:text-2xl lg:text-3xl">
              Book an Event
            </h2>
          </ScrollReveal>

          <ScrollRevealStagger className="flex w-full flex-col gap-3 md:gap-4">
              <ScrollRevealItem y={20}>
              <div className="relative group">
                <div className="relative flex h-[50px] items-center justify-center rounded-none border-2 border-white/50 bg-transparent px-4 transition-colors focus-within:border-secondary md:h-[60px] md:px-6">
                  <input
                    type="tel"
                    placeholder="Enter Your Phone Number"
                    aria-label="Phone number"
                    className="w-full bg-transparent text-center text-sm font-bold text-white outline-none placeholder:text-white/50 md:text-base"
                    value={phoneEvent}
                    onChange={(e) => setPhoneEvent(e.target.value)}
                  />
                </div>
              </div>
              </ScrollRevealItem>

              <ScrollRevealItem y={20}>
              <div ref={eventTypeRef}>
                <div className="relative group">
                  <div
                    role="button"
                    tabIndex={0}
                    aria-label="Event type"
                    aria-expanded={isEventTypeOpen}
                    onClick={() => setIsEventTypeOpen(!isEventTypeOpen)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setIsEventTypeOpen(!isEventTypeOpen);
                      }
                    }}
                    className={`flex h-[50px] cursor-pointer items-center justify-between rounded-none border-2 bg-transparent px-4 text-sm font-bold text-white transition-colors focus:border-secondary focus-visible:border-secondary md:h-[60px] md:px-6 md:text-base ${isEventTypeOpen ? "border-secondary" : "border-white/50"}`}
                  >
                    <span
                      className={`min-w-0 flex-1 truncate text-center text-sm font-bold md:text-base ${eventType ? "text-white" : "text-white/50"}`}
                    >
                      {eventType || "Select"}
                    </span>
                    <FaChevronDown
                      className={`shrink-0 text-[11px] text-white transition-transform duration-300 ${isEventTypeOpen ? "rotate-180" : ""}`}
                    />
                  </div>

                  <AnimatePresence>
                    {isEventTypeOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 right-0 top-full z-50 w-full pt-2"
                      >
                        <div className="overflow-hidden rounded-lg border border-white bg-black shadow-2xl">
                          <div className="flex flex-col divide-y divide-white/15">
                            {[
                              { val: "birthday", label: "Birthday Parties" },
                              { val: "class-party", label: "Class Party" },
                              {
                                val: "work-gathering",
                                label: "Work Gatherings",
                              },
                              { val: "meetings", label: "Meetings" },
                            ].map((opt) => (
                              <button
                                key={opt.val}
                                type="button"
                                onClick={() => {
                                  setEventType(opt.label);
                                  setIsEventTypeOpen(false);
                                }}
                                className={reserveDropdownItemClass(
                                  eventType === opt.label
                                )}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
              </ScrollRevealItem>

              <ScrollRevealItem y={20}>
              <div ref={guestEventRef}>
                <div className="relative group">
                  <div
                    role="button"
                    tabIndex={0}
                    aria-label="Number of guests"
                    onClick={() => setIsGuestEventOpen(!isGuestEventOpen)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setIsGuestEventOpen(!isGuestEventOpen);
                      }
                    }}
                    className={`flex h-[50px] cursor-pointer items-center justify-between rounded-none border-2 bg-transparent px-4 text-sm font-bold text-white transition-colors focus:border-secondary focus-visible:border-secondary md:h-[60px] md:px-6 md:text-base ${isGuestEventOpen ? "border-secondary" : "border-white/50"}`}
                  >
                    <span className="min-w-0 flex-1 truncate text-center text-sm font-bold text-white md:text-base">
                      {guestsEvent} {guestsEvent === 1 ? "Guest" : "Guests"}
                    </span>
                    <FaChevronDown
                      className={`shrink-0 text-[11px] text-white transition-transform duration-300 ${isGuestEventOpen ? "rotate-180" : ""}`}
                    />
                  </div>

                  <AnimatePresence>
                    {isGuestEventOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 right-0 top-full z-50 w-full pt-2"
                      >
                        <div className="overflow-hidden rounded-lg border border-white bg-black shadow-2xl">
                          <div className="custom-scrollbar max-h-[240px] overflow-y-auto">
                            <div className="flex flex-col divide-y divide-white/15">
                              {[...Array(20)].map((_, i) => (
                                <button
                                  key={i + 1}
                                  type="button"
                                  onClick={() => {
                                    setGuestsEvent(i + 1);
                                    setIsGuestEventOpen(false);
                                  }}
                                  className={reserveDropdownItemClass(
                                    guestsEvent === i + 1
                                  )}
                                >
                                  {i + 1} {i + 1 === 1 ? "Guest" : "Guests"}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
              </ScrollRevealItem>

              <ScrollRevealItem y={20}>
              <div className="relative">
                <label className="group relative flex h-[50px] cursor-pointer items-center justify-center rounded-none border-2 border-white/50 bg-transparent px-4 text-center transition-colors focus-within:border-secondary md:h-[60px]">
                  <div className="w-full text-center">
                    {dateEvent ? (
                      <span className="text-xs font-bold text-white md:text-sm">
                        {dateEvent}
                      </span>
                    ) : (
                      <span className="text-xs font-bold uppercase tracking-widest text-white/50 md:text-sm">
                        Select Date
                      </span>
                    )}
                  </div>
                  <input
                    type="date"
                    aria-label="Date"
                    className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                    onChange={(e) => setDateEvent(e.target.value)}
                    value={dateEvent}
                    onClick={(e) => {
                      try {
                        e.target.showPicker();
                      } catch (err) {
                        /* noop */
                      }
                    }}
                  />
                </label>
              </div>
              </ScrollRevealItem>

              <ScrollRevealItem y={20}>
              <AnimatedButton className="!h-[52px] !w-full !rounded-none !bg-white !px-3 !text-secondary !shadow-none transition-colors duration-200 hover:!bg-gray-200 hover:!text-secondary md:!h-[58px] md:!px-4">
                <span className="whitespace-nowrap text-sm font-bold uppercase tracking-widest md:text-base">
                  Book an Event
                </span>
              </AnimatedButton>
              </ScrollRevealItem>
          </ScrollRevealStagger>
        </div>
      </div>
    </section>
  );
}
