export const RESERVE_SECTIONS = {
  privateDining: "private-dining",
  bookEvent: "book-an-event",
};

export const HOME_NAV_SECTIONS = {
  eatDrink: "eat-drink",
  gaming: "gaming",
  festivals: "kingpin-festivals",
  shop: "shop",
};

export const ALL_HOME_SECTION_IDS = [
  ...Object.values(RESERVE_SECTIONS),
  ...Object.values(HOME_NAV_SECTIONS),
];

export function scrollToSection(
  id,
  { offset = 100, behavior = "smooth" } = {},
) {
  const el = document.getElementById(id);
  if (!el) return false;

  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: Math.max(0, top), behavior });
  return true;
}
