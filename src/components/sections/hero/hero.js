"use client";

import React from "react";
import { motion } from "framer-motion";

/** YouTube watch URL থেকে শুধু ভিডিও আইডি (যেমন `youtube.com/watch?v=XXXX` → `XXXX`). */
const HERO_YOUTUBE_VIDEO_ID = "MAdLCPRehI4";

function heroYouTubeEmbedSrc(videoId) {
  const q = new URLSearchParams({
    autoplay: "1",
    mute: "1",
    controls: "0",
    loop: "1",
    playlist: videoId,
    playsinline: "1",
    rel: "0",
    modestbranding: "1",
    iv_load_policy: "3",
    fs: "0",
    disablekb: "1",
  });
  return `https://www.youtube-nocookie.com/embed/${videoId}?${q.toString()}`;
}

const heroContent = {
  title: "Your All-In-One Playground",
  subtitle: "Join the festival of food and fun",
  description:
    "KingPin is your ultimate destination for high-energy entertainment and premium hospitality. We blend a vibrant social atmosphere with diverse entertainment options to create unforgettable experiences for friends, families, and colleagues.",
};

const HeroSection = () => {
  return (
    <section className="relative z-0 -mt-[5.5rem] flex min-h-[70vh] w-full min-w-0 flex-col overflow-hidden bg-black pt-[5.5rem] font-sans sm:-mt-24 sm:min-h-[78vh] sm:pt-24 md:min-h-[85vh] md:pt-24 lg:-mt-[7.25rem] lg:min-h-[92vh] lg:pt-[7.25rem]">
      {/* Background: fills full section (including area under sticky header) */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-black">
        <iframe
          title="Hero background"
          src={heroYouTubeEmbedSrc(HERO_YOUTUBE_VIDEO_ID)}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2 border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/25 to-transparent" />
        <div className="absolute inset-0 bg-black/25" />
      </div>

      <div className="relative z-10 flex min-h-0 flex-1 flex-col">
        <div className="maaleen-container flex min-w-0 flex-1 flex-col py-6 sm:py-10 md:py-12">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.95 }}
            className="flex flex-1 flex-col"
          >
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-6 w-full max-w-full text-2xl font-semibold leading-tight text-white drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)] sm:mt-10 sm:text-3xl md:mt-14 md:text-4xl md:whitespace-nowrap lg:mt-16 lg:text-5xl"
            >
              {heroContent.title}
            </motion.h1>

            <motion.h3
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.95,
                delay: 0.22,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-2 w-full max-w-full text-sm font-semibold text-white sm:mt-3 sm:text-base sm:whitespace-nowrap md:text-xl lg:text-2xl"
            >
              {heroContent.subtitle}
            </motion.h3>

            <div
              className="min-h-4 w-full flex-1 max-h-20 sm:max-h-40 md:max-h-52 lg:max-h-60"
              aria-hidden
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.95,
                delay: 0.34,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="max-w-xl text-xs font-semibold leading-relaxed text-white/95 sm:max-w-2xl sm:text-sm md:text-base lg:text-lg"
            >
              {heroContent.description}
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
