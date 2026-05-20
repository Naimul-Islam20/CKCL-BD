"use client";

import Image from "next/image";

const LIGHT_BG_CARDS = new Set(["silver", "gold"]);

export function kingpinCardLogoVariant(cardId) {
  return LIGHT_BG_CARDS.has(cardId) ? "light" : "dark";
}

export default function KingpinCardLogo({
  cardId = "platinum",
  variant,
  className = "h-4 w-auto md:h-5",
}) {
  const resolved = variant ?? kingpinCardLogoVariant(cardId);
  const src =
    resolved === "light" ? "/KingPin-Logo.png" : "/KingPin-Logo-White.png";

  return (
    <Image
      src={src}
      alt="Kingpin"
      width={120}
      height={40}
      className={className}
    />
  );
}
