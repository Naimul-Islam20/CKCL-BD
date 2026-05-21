"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { GoChevronUp, GoChevronDown } from "react-icons/go";
import { useDemoCustomer } from "@/context/DemoCustomerContext";
import { isNavItemActive, pathMatches } from "@/lib/navActive";
import { RESERVE_SECTIONS, scrollToSection } from "@/lib/scrollToSection";

const MobileMenu = ({ isOpen, onClose, menus }) => {
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  const handleReserveNav = (e, sectionId) => {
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

  const mobileBtnClass =
    "font-bold uppercase tracking-widest rounded-xl px-6 py-3 cursor-pointer flex w-full items-center justify-center";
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
              className="fixed top-0 right-0 z-50 flex h-full min-h-screen w-[280px] flex-col bg-white shadow-2xl"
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

        <div className="min-h-0 flex-1 overflow-y-auto p-4 flex flex-col">
          <ul className="space-y-0 flex-grow">
            {menus.map((menu) => {
              const hasChildren = menu.has_child === 1 && Array.isArray(menu.child);
              const menuActive = navReady && isNavItemActive(menu, pathname);

              return (
                <li
                  key={menu.id}
                  className={`nav-menu-item nav-menu-item--mobile mb-2 px-1.5 py-0.5 uppercase last:mb-0 ${
                    menuActive ? "nav-menu-item--active" : ""
                  }`}
                >
                  {hasChildren ? (
                    <>
                      <button
                        type="button"
                        className="flex w-full cursor-pointer items-center justify-between py-1.5 text-left uppercase"
                        onClick={() => toggleMenu(menu.id)}
                      >
                        <span
                          className={`text-base font-medium ${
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
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="mt-1 space-y-0 pl-4 overflow-hidden"
                          >
                            {menu.child.map((child, idx) => {
                              const childActive =
                                child.path && pathMatches(pathname, child.path);
                              return (
                              <li key={idx}>
                                <Link
                                  href={child.path}
                                  scroll={!childActive}
                                  onClick={(e) => handleNavClick(e, child.path)}
                                  className={`block rounded py-1.5 text-sm font-semibold transition-colors ${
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
                  ) : menu.path && menu.path !== "#" ? (
                    <Link
                      href={menu.path}
                      scroll={!pathMatches(pathname, menu.path)}
                      className={`block py-1.5 text-base ${
                        menuActive ? "text-white" : "text-gray-800"
                      }`}
                      onClick={(e) => handleNavClick(e, menu.path)}
                    >
                      {menu.menu_name}
                    </Link>
                  ) : (
                    <span
                      className={`block py-1.5 text-base ${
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

          <div className="mt-auto space-y-4 border-t border-gray-200 pt-6">
            <div className="flex flex-row gap-2">
              <Link
                href={`/#${RESERVE_SECTIONS.privateDining}`}
                onClick={(e) => handleReserveNav(e, RESERVE_SECTIONS.privateDining)}
                className={`btn-primary ${mobileBtnClass} flex-1 !px-1 !py-4 !text-[9px]`}
              >
                PRIVATE DINING
              </Link>

              <Link
                href={`/#${RESERVE_SECTIONS.bookEvent}`}
                onClick={(e) => handleReserveNav(e, RESERVE_SECTIONS.bookEvent)}
                className={`btn-secondary ${mobileBtnClass} flex-1 !px-2 !py-4 !text-[9px]`}
              >
                BOOK AN EVENT
              </Link>
            </div>

            <div>
              {isAuthenticated ? (
                <Link
                  href="/dashboard"
                  scroll={!pathMatches(pathname, "/dashboard")}
                  onClick={(e) => handleNavClick(e, "/dashboard")}
                  className={`btn-primary ${mobileBtnClass} !py-4 !text-[10px]`}
                >
                  Dashboard
                </Link>
              ) : (
                <Link
                  href="/login"
                  scroll={!pathMatches(pathname, "/login")}
                  onClick={(e) => handleNavClick(e, "/login")}
                  className={`btn-primary ${mobileBtnClass} !py-4 !text-[10px]`}
                >
                  Sign In
                </Link>
              )}
            </div>

            <p className="text-center text-xs font-normal uppercase tracking-wide text-gray-600 tabular-nums">
              Hotline:{" "}
              <a
                href="tel:+8801822007691"
                className="font-semibold text-black no-underline hover:text-primary"
              >
                01822007691
              </a>
            </p>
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
