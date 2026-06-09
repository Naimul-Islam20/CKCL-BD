"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const EASE_SMOOTH = [0.22, 1, 0.36, 1];
const EASE_SNAP = [0.34, 1.1, 0.64, 1];

export const SLIDER_VARIANTS = {
  committee: {
    hidden: { opacity: 0, y: 36, scale: 0.94 },
    visible: { opacity: 1, y: 0, scale: 1 },
    slideHidden: { opacity: 1, y: 10, scale: 0.98 },
    duration: 1,
    slideDuration: 0.4,
    stagger: 0.14,
    ease: EASE_SMOOTH,
  },
  facilities: {
    hidden: { opacity: 0, y: 48, scale: 0.97 },
    visible: { opacity: 1, y: 0, scale: 1 },
    slideHidden: { opacity: 1, y: 12, scale: 0.98 },
    duration: 1.05,
    slideDuration: 0.4,
    stagger: 0.15,
    ease: EASE_SMOOTH,
  },
  members: {
    hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)" },
    slideHidden: { opacity: 1, y: 8, filter: "blur(2px)" },
    duration: 1,
    slideDuration: 0.38,
    stagger: 0.14,
    ease: EASE_SMOOTH,
  },
  gallery: {
    hidden: { opacity: 0, scale: 0.86 },
    visible: { opacity: 1, scale: 1 },
    slideHidden: { opacity: 1, scale: 0.97 },
    duration: 0.85,
    slideDuration: 0.38,
    stagger: 0.1,
    ease: EASE_SNAP,
  },
};

function getVisibleIndices(swiper) {
  if (!swiper) return [];

  const count =
    swiper.slidesPerViewDynamic?.() ||
    (typeof swiper.params.slidesPerView === "number"
      ? swiper.params.slidesPerView
      : 1);

  const start = swiper.activeIndex;
  const indices = [];

  for (let i = 0; i < count; i++) {
    const idx = start + i;
    if (idx >= 0 && idx < swiper.slides.length) indices.push(idx);
  }

  return indices;
}

export function useSliderAnimation(variant = "facilities") {
  const config = SLIDER_VARIANTS[variant] ?? SLIDER_VARIANTS.facilities;

  const containerRef = useRef(null);
  const swiperRef = useRef(null);
  const skipFirstEvent = useRef(true);
  const isInView = useInView(containerRef, { once: true, amount: 0.12 });

  const seenRef = useRef(new Set());
  const [batch, setBatch] = useState([]);
  const [seenTick, setSeenTick] = useState(0);
  const [started, setStarted] = useState(false);
  const [slideChangeBatch, setSlideChangeBatch] = useState(false);

  const playBatch = useCallback((indices, fromSlideChange = false) => {
    const fresh = indices.filter((i) => !seenRef.current.has(i));
    if (!fresh.length) return;
    setSlideChangeBatch(fromSlideChange);
    setStarted(true);
    setBatch(fresh);
  }, []);

  const markSeen = useCallback((index) => {
    if (seenRef.current.has(index)) return;
    seenRef.current.add(index);
    setBatch((prev) => prev.filter((i) => i !== index));
    setSeenTick((t) => t + 1);
  }, []);

  const run = useCallback(
    (swiper, fromSlideChange = false) => {
      if (!swiper) return;
      playBatch(getVisibleIndices(swiper), fromSlideChange);
    },
    [playBatch],
  );

  useEffect(() => {
    if (isInView && swiperRef.current) run(swiperRef.current, false);
  }, [isInView, run]);

  const onSwiperReady = useCallback(
    (swiper) => {
      swiperRef.current = swiper;

      swiper.on("slideChangeTransitionStart", () => {
        if (skipFirstEvent.current) {
          skipFirstEvent.current = false;
          return;
        }
        run(swiper, true);
      });
    },
    [run],
  );

  const hasPlayed = useCallback(
    (index) => seenRef.current.has(index),
    [seenTick, batch],
  );

  const isEntering = useCallback(
    (index) => batch.includes(index),
    [batch],
  );

  const getDelay = useCallback(
    (index) => {
      if (slideChangeBatch) return 0;
      const pos = batch.indexOf(index);
      return pos >= 0 ? pos * config.stagger : 0;
    },
    [batch, slideChangeBatch, config.stagger],
  );

  return {
    containerRef,
    variant,
    started,
    slideChangeBatch,
    onSwiperReady,
    hasPlayed,
    isEntering,
    getDelay,
    markSeen,
  };
}

export function SliderAnimateItem({
  variant = "facilities",
  index,
  started,
  slideChangeBatch,
  hasPlayed,
  isEntering,
  getDelay,
  onComplete,
  children,
  className = "",
}) {
  const reduceMotion = useReducedMotion();
  const config = SLIDER_VARIANTS[variant] ?? SLIDER_VARIANTS.facilities;

  if (reduceMotion || hasPlayed(index)) {
    return <div className={className}>{children}</div>;
  }

  if (!started && !isEntering(index)) {
    return (
      <div className={className} aria-hidden>
        <div className="pointer-events-none opacity-0">{children}</div>
      </div>
    );
  }

  if (!isEntering(index)) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={{
        hidden: slideChangeBatch ? config.slideHidden : config.hidden,
        visible: config.visible,
      }}
      initial="hidden"
      animate="visible"
      transition={{
        duration: slideChangeBatch ? config.slideDuration : config.duration,
        delay: getDelay(index),
        ease: config.ease,
      }}
      onAnimationComplete={() => onComplete?.(index)}
    >
      {children}
    </motion.div>
  );
}
