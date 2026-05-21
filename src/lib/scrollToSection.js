export const RESERVE_SECTIONS = {
  privateDining: "private-dining",
  bookEvent: "book-an-event",
};

export function scrollToSection(id, { offset = 100, behavior = "smooth" } = {}) {
  const el = document.getElementById(id);
  if (!el) return false;

  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: Math.max(0, top), behavior });
  return true;
}
