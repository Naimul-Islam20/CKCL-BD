"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { REVEAL_EASE } from "@/components/ui/scroll-reveal";

export const SLIDER_REVEAL_DURATION = 0.8;
export const SLIDER_STAGGER = 0.12;

function getSlidesPerView(swiper) {
  if (!swiper) return 1;

  const dynamic = swiper.slidesPerViewDynamic?.();
  if (typeof dynamic === "number" && dynamic > 0) {
    return Math.ceil(dynamic);
  }

  const spv = swiper.params.slidesPerView;
  return typeof spv === "number" ? spv : 1;
}

export function useSliderSectionReveal() {
  const containerRef = useRef(null);
  const swiperRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.15 });
  const [animateCount, setAnimateCount] = useState(0);

  const lockAnimateCount = useCallback(() => {
    if (!swiperRef.current) return;
    setAnimateCount(getSlidesPerView(swiperRef.current));
  }, []);

  useEffect(() => {
    if (isInView) lockAnimateCount();
  }, [isInView, lockAnimateCount]);

  const onSwiperReady = useCallback(
    (swiper) => {
      swiperRef.current = swiper;
      swiper.on("breakpoint", lockAnimateCount);
      if (isInView) lockAnimateCount();
    },
    [isInView, lockAnimateCount],
  );

  const shouldAnimateSlide = useCallback(
    (index) => isInView && animateCount > 0 && index < animateCount,
    [isInView, animateCount],
  );

  return { containerRef, isInView, onSwiperReady, shouldAnimateSlide };
}

const VARIANTS = {
  card: {
    hidden: { opacity: 0, y: 48, scale: 0.9 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
  tile: {
    hidden: { opacity: 0, scale: 0.85 },
    visible: { opacity: 1, scale: 1 },
  },
};

export function SliderRevealItem({
  index,
  isInView,
  shouldAnimateSlide,
  children,
  className = "",
  variant = "card",
}) {
  const reduceMotion = useReducedMotion();
  const shouldAnimate = shouldAnimateSlide(index);
  const motionVariant = VARIANTS[variant] ?? VARIANTS.card;

  if (reduceMotion || !shouldAnimate) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={motionVariant}
      transition={{
        duration: SLIDER_REVEAL_DURATION,
        delay: index * SLIDER_STAGGER,
        ease: REVEAL_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}
