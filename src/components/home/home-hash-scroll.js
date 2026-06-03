"use client";

import { useEffect } from "react";
import { ALL_HOME_SECTION_IDS, scrollToSection } from "@/lib/scrollToSection";

/** Scrolls to homepage section when URL has a matching hash (initial load + hashchange). */
export default function HomeHashScroll() {
  useEffect(() => {
    const scrollFromHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (!ALL_HOME_SECTION_IDS.includes(hash)) return;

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

  return null;
}
