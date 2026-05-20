// app/imagepage/page.tsx
"use client";

import { ScrollReveal } from "@/components/ui/scroll-reveal";

export default function ImagePage() {
  return (
    <main className="mx-auto max-w-[1330px] px-4 pt-6 md:px-0 md:pt-12 lg:px-0">
      <ScrollReveal className="w-full" y={36}>
        <img
          src="/kp-royal-rewards-phase-2-website-image-block-desktop.gif"
          alt="Example"
          className="w-full h-auto object-contain"
        />
      </ScrollReveal>
    </main>
  );
}
