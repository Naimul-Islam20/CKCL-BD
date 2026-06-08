"use client";

import { motion, useReducedMotion } from "framer-motion";
import { REVEAL_EASE } from "@/components/ui/scroll-reveal";

const childVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.95, ease: REVEAL_EASE },
  },
};

const lineVariants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 0.9, ease: REVEAL_EASE },
  },
};

export default function SectionHeader({
  eyebrow,
  title,
  action,
  align = "center",
  className = "",
}) {
  const reduceMotion = useReducedMotion();

  const alignClass =
    align === "left" ? "text-left" : action ? "text-center sm:flex-1" : "text-center";

  const lineAlign =
    align === "left" ? "origin-left" : "mx-auto origin-center";

  const titleBlock = (
    <div className={alignClass}>
      {eyebrow &&
        (reduceMotion ? (
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.35em] text-primary">
            {eyebrow}
          </p>
        ) : (
          <motion.p
            variants={childVariants}
            className="mb-3 text-xs font-bold uppercase tracking-[0.35em] text-primary"
          >
            {eyebrow}
          </motion.p>
        ))}
      {reduceMotion ? (
        <h2 className="text-2xl font-bold uppercase leading-tight text-secondary sm:text-3xl md:text-4xl">
          {title}
        </h2>
      ) : (
        <motion.h2
          variants={childVariants}
          className="text-2xl font-bold uppercase leading-tight text-secondary sm:text-3xl md:text-4xl"
        >
          {title}
        </motion.h2>
      )}
      {reduceMotion ? (
        <div className={`mt-5 h-[3px] w-16 bg-primary ${lineAlign}`} />
      ) : (
        <motion.div
          variants={lineVariants}
          className={`mt-5 h-[3px] w-16 bg-primary ${lineAlign}`}
        />
      )}
    </div>
  );

  const headerContent = action ? (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-end sm:justify-between">
      {titleBlock}
      {reduceMotion ? (
        <div className="shrink-0">{action}</div>
      ) : (
        <motion.div
          className="shrink-0"
          initial={{ opacity: 0, x: 12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, delay: 0.45, ease: REVEAL_EASE }}
        >
          {action}
        </motion.div>
      )}
    </div>
  ) : (
    titleBlock
  );

  if (reduceMotion) {
    return (
      <div className={`mb-8 md:mb-12 ${alignClass} ${className}`}>
        {headerContent}
      </div>
    );
  }

  return (
    <motion.div
      className={`mb-8 md:mb-12 ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.2 } },
      }}
    >
      {headerContent}
    </motion.div>
  );
}
