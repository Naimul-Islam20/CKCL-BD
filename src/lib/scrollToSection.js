export const HOME_NAV_SECTIONS = {
  facilities: "facilities",
  ourMembers: "our-members",
  gallery: "gallery",
  foundingCommittee: "founding-committee",
  newsEvents: "news-events",
};

export const ALL_HOME_SECTION_IDS = [...Object.values(HOME_NAV_SECTIONS)];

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
