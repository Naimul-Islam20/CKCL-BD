/** True when `pathname` is this href or a nested segment under it. */
export function pathMatches(pathname, href) {
  if (!href || href === "#") return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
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
