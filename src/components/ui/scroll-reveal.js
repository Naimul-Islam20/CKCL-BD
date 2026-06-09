"use client";

import { motion, useReducedMotion } from "framer-motion";

export const REVEAL_EASE = [0.22, 1, 0.36, 1];

export const REVEAL_DURATION = 1.05;
export const REVEAL_STAGGER = 0.16;
export const REVEAL_DELAY_CHILDREN = 0.2;

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  y = 32,
  x = 0,
  scale = 0.97,
  amount = 0.12,
  once = true,
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once, amount }}
      transition={{ duration: REVEAL_DURATION, delay, ease: REVEAL_EASE }}
    >
      {children}
    </motion.div>
  );
}

export function ScrollRevealStagger({
  children,
  className = "",
  stagger = REVEAL_STAGGER,
  delayChildren = REVEAL_DELAY_CHILDREN,
  amount = 0.1,
  once = true,
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger, delayChildren },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function ScrollRevealItem({
  children,
  className = "",
  y = 24,
  x = 0,
  scale = 0.97,
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y, x, scale },
        visible: {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          transition: { duration: REVEAL_DURATION, ease: REVEAL_EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function RevealFromLeft({ children, className = "", delay = 0 }) {
  return (
    <ScrollReveal className={className} x={-36} y={0} delay={delay}>
      {children}
    </ScrollReveal>
  );
}

export function RevealFromRight({ children, className = "", delay = 0 }) {
  return (
    <ScrollReveal className={className} x={36} y={0} delay={delay}>
      {children}
    </ScrollReveal>
  );
}
