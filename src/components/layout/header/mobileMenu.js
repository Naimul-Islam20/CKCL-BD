"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { GoChevronUp, GoChevronDown } from "react-icons/go";
import { useDemoCustomer } from "@/context/DemoCustomerContext";
import { isNavItemActive, pathMatches } from "@/lib/navActive";
import { scrollToSection } from "@/lib/scrollToSection";
import { SOCIAL_LINKS } from "@/lib/socialLinks";

const MobileMenu = ({ isOpen, onClose, menus }) => {
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  const handleSectionNav = (e, sectionId) => {
    onClose();
    if (isHomePage) {
      e.preventDefault();
      window.history.replaceState(null, "", `/#${sectionId}`);
      scrollToSection(sectionId);
    }
  };

  const handleNavClick = (e, href) => {
    if (href && href !== "#" && pathMatches(pathname, href)) {
      e.preventDefault();
    }
    onClose();
  };

  const mobileActionBtn =
    "flex min-h-[44px] min-w-0 w-full items-center justify-center rounded-xl px-3 py-3 text-center text-xs font-bold uppercase leading-snug tracking-wide sm:text-sm";
  const { isAuthenticated } = useDemoCustomer();
  const [activeMenu, setActiveMenu] = useState(null);
  const [navReady, setNavReady] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    setNavReady(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const toggleMenu = (id) => {
    setActiveMenu((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 cursor-default bg-black/60 backdrop-blur-sm border-0 p-0"
              onClick={onClose}
              aria-label="Close menu"
            />

            <motion.div
              ref={menuRef}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 z-50 flex h-full min-h-0 w-[min(100vw,20rem)] max-w-full flex-col bg-white shadow-2xl sm:w-80"
              aria-hidden={!isOpen}
            >
              <div className="flex shrink-0 items-center justify-between border-b border-gray-300 p-4">
                <h2 className="text-xl font-semibold text-black">Menu</h2>
                <button
                  type="button"
                  onClick={onClose}
                  className="text-2xl text-black"
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>

              <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain">
                <ul className="min-w-0 shrink-0 space-y-1.5 p-4 pb-2">
                  {menus.map((menu) => {
                    const hasChildren =
                      menu.has_child === 1 && Array.isArray(menu.child);
                    const menuActive =
                      navReady && isNavItemActive(menu, pathname);

                    return (
                      <li
                        key={menu.id}
                        className={`nav-menu-item nav-menu-item--mobile min-w-0 uppercase ${
                          menuActive ? "nav-menu-item--active" : ""
                        }`}
                      >
                        {hasChildren ? (
                          <>
                            <button
                              type="button"
                              className="flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 text-left uppercase"
                              onClick={() => toggleMenu(menu.id)}
                            >
                              <span
                                className={`min-w-0 flex-1 text-sm font-medium leading-snug break-words sm:text-base ${
                                  menuActive ? "text-white" : "text-black"
                                }`}
                              >
                                {menu.menu_name}
                              </span>
                              {activeMenu === menu.id ? (
                                <GoChevronUp
                                  className={`shrink-0 ${menuActive ? "text-white" : "text-black"}`}
                                />
                              ) : (
                                <GoChevronDown
                                  className={`shrink-0 ${menuActive ? "text-white" : "text-black"}`}
                                />
                              )}
                            </button>

                            <AnimatePresence>
                              {activeMenu === menu.id && (
                                <motion.ul
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{
                                    duration: 0.3,
                                    ease: "easeInOut",
                                  }}
                                  className="mt-1 space-y-0 pl-4 overflow-hidden"
                                >
                                  {menu.child.map((child, idx) => {
                                    const childActive =
                                      child.path &&
                                      pathMatches(pathname, child.path);
                                    return (
                                      <li key={idx}>
                                        <Link
                                          href={child.path}
                                          scroll={!childActive}
                                          onClick={(e) =>
                                            handleNavClick(e, child.path)
                                          }
                                          className={`block min-w-0 rounded py-1.5 text-sm font-semibold leading-snug break-words transition-colors ${
                                            childActive
                                              ? "bg-primary text-white"
                                              : menuActive
                                                ? "text-white/90 hover:text-white"
                                                : "text-gray-600 hover:text-primary"
                                          }`}
                                        >
                                          {child.name}
                                        </Link>
                                      </li>
                                    );
                                  })}
                                </motion.ul>
                              )}
                            </AnimatePresence>
                          </>
                        ) : menu.sectionId ? (
                          <Link
                            href={`/#${menu.sectionId}`}
                            className={`block min-w-0 text-sm leading-snug break-words sm:text-base ${
                              menuActive ? "text-white" : "text-gray-800"
                            }`}
                            onClick={(e) => handleSectionNav(e, menu.sectionId)}
                          >
                            {menu.menu_name}
                          </Link>
                        ) : menu.path && menu.path !== "#" ? (
                          <Link
                            href={menu.path}
                            scroll={!pathMatches(pathname, menu.path)}
                            className={`block min-w-0 text-sm leading-snug break-words sm:text-base ${
                              menuActive ? "text-white" : "text-gray-800"
                            }`}
                            onClick={(e) => handleNavClick(e, menu.path)}
                          >
                            {menu.menu_name}
                          </Link>
                        ) : (
                          <span
                            className={`block min-w-0 text-sm leading-snug break-words sm:text-base ${
                              menuActive ? "text-white" : "text-gray-800"
                            }`}
                          >
                            {menu.menu_name}
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-auto shrink-0 space-y-3 border-t border-gray-200 p-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:space-y-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex shrink-0 items-center gap-1.5">
                      {SOCIAL_LINKS.map(({ Icon, href, label }) => (
                        <a
                          key={label}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={label}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-gray-50 text-gray-800 transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-white"
                        >
                          <Icon className="text-sm" />
                        </a>
                      ))}
                    </div>
                    {isAuthenticated ? (
                      <Link
                        href="/dashboard"
                        scroll={!pathMatches(pathname, "/dashboard")}
                        onClick={(e) => handleNavClick(e, "/dashboard")}
                        className={`btn-primary min-w-0 flex-1 ${mobileActionBtn}`}
                      >
                        Dashboard
                      </Link>
                    ) : (
                      <div className="grid min-w-0 flex-1 grid-cols-2 gap-2">
                        <Link
                          href="/login"
                          scroll={!pathMatches(pathname, "/login")}
                          onClick={(e) => handleNavClick(e, "/login")}
                          className={`btn-primary ${mobileActionBtn}`}
                        >
                          Sign In
                        </Link>
                        <Link
                          href="/signup"
                          scroll={!pathMatches(pathname, "/signup")}
                          onClick={(e) => handleNavClick(e, "/signup")}
                          className={`btn-secondary ${mobileActionBtn}`}
                        >
                          New Member
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default MobileMenu;
