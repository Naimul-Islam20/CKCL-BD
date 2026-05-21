/** Strip trailing slash and ignore hash/query for stable matching (incl. Vercel). */
export function normalizePathname(pathname) {
  if (!pathname || typeof pathname !== "string") return "/";
  const path = pathname.split("?")[0].split("#")[0];
  if (path === "/") return "/";
  return path.endsWith("/") ? path.slice(0, -1) : path;
}

/** True when `pathname` is this href or a nested segment under it. */
export function pathMatches(pathname, href) {
  const current = normalizePathname(pathname);
  if (!href || href === "#") return false;
  const target = normalizePathname(href);
  if (target === "/") return current === "/";
  return current === target || current.startsWith(`${target}/`);
}

/** True when this nav item (or any of its children) matches the current route. */
export function isNavItemActive(item, pathname) {
  if (item.path && item.path !== "#" && pathMatches(pathname, item.path)) {
    return true;
  }
  if (item.has_child === 1 && Array.isArray(item.child)) {
    return item.child.some((c) => c.path && pathMatches(pathname, c.path));
  }
  return false;
}
