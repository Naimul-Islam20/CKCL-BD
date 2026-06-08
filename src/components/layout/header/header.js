"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaChevronDown, FaBars } from "react-icons/fa";
import { SOCIAL_LINKS } from "@/lib/socialLinks";
import MobileMenu from "./mobileMenu";
import { AnimatePresence, motion } from "framer-motion";

import { useDemoCustomer } from "@/context/DemoCustomerContext";
import { isNavItemActive, pathMatches } from "@/lib/navActive";
import { scrollToSection } from "@/lib/scrollToSection";
import ClubLogo from "@/components/ui/club-logo";

export default function Header() {
  const { isAuthenticated } = useDemoCustomer();
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [openMenu, setOpenMenu] = useState(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [navReady, setNavReady] = useState(false);

  const showTopRow = !isScrolled && !isMobileOpen;
  const headerShadow = isScrolled || isMobileOpen;

  useEffect(() => {
    setNavReady(true);
  }, []);

  const closeMobileMenu = useCallback(() => setIsMobileOpen(false), []);

  const handleSectionNav = useCallback(
    (e, sectionId) => {
      closeMobileMenu();
      if (isHomePage) {
        e.preventDefault();
        window.history.replaceState(null, "", `/#${sectionId}`);
        scrollToSection(sectionId);
      }
    },
    [closeMobileMenu, isHomePage],
  );

  const handleNavClick = useCallback(
    (e, href) => {
      if (href && href !== "#" && pathMatches(pathname, href)) {
        e.preventDefault();
      }
      closeMobileMenu();
    },
    [closeMobileMenu, pathname],
  );

  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const simpleHeaderBtn =
    "btn-primary inline-flex min-w-0 shrink-0 items-center justify-center rounded-lg px-2 py-1 text-xs font-bold uppercase tracking-widest xl:text-sm";
  const simpleHeaderBtnSecondary =
    "btn-secondary inline-flex min-w-0 shrink-0 items-center justify-center rounded-lg px-2 py-1 text-xs font-bold uppercase tracking-widest xl:text-sm";
  const headerSocialBtn =
    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-gray-50 text-secondary transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-white";

  const navMenus = [
    { id: 1, menu_name: "Home", path: "/", has_child: 0 },
    { id: 2, menu_name: "About us", path: "/about-us", has_child: 0 },
    { id: 3, menu_name: "Facilities", path: "/facilities", has_child: 0 },
    { id: 4, menu_name: "Membership", path: "/membership", has_child: 0 },
    { id: 5, menu_name: "Media Center", path: "/media-center", has_child: 0 },
    { id: 6, menu_name: "Resource", path: "/resource", has_child: 0 },
    { id: 7, menu_name: "Contact Us", path: "/contact-us", has_child: 0 },
  ];

  const headerHeightClass = isScrolled
    ? "h-14 sm:h-[3.75rem]"
    : "h-[4.25rem] sm:h-20 lg:h-[6.5rem]";

  const logoSizeClass = isScrolled
    ? "h-9 sm:h-10"
    : "h-12 sm:h-14 lg:h-[4.5rem]";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-white text-secondary transition-[height,box-shadow] duration-300 ease-in-out ${headerHeightClass} ${
          headerShadow ? "shadow-sm" : ""
        }`}
      >
        <div className="maaleen-container flex h-full gap-3 sm:gap-4">
          <ClubLogo
            onClick={closeMobileMenu}
            className={logoSizeClass}
          />

          <div className="flex min-w-0 flex-1 flex-col justify-center">
            {/* Top row — social + auth, hides on scroll */}
            <div
              className={`hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out lg:block ${
                showTopRow ? "max-h-9 opacity-100" : "max-h-0 opacity-0"
              }`}
              aria-hidden={!showTopRow}
            >
              <div className="flex h-9 items-center justify-end gap-2">
                <div className="flex items-center gap-1.5">
                  {SOCIAL_LINKS.map(({ Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className={headerSocialBtn}
                    >
                      <Icon className="text-sm" />
                    </a>
                  ))}
                </div>
                {isAuthenticated ? (
                  <Link
                    href="/dashboard"
                    onClick={closeMobileMenu}
                    className={simpleHeaderBtn}
                  >
                    Dashboard
                  </Link>
                ) : (
                  <>
                    <Link
                      href="/login"
                      onClick={closeMobileMenu}
                      className={simpleHeaderBtn}
                    >
                      Sign In
                    </Link>
                    <Link
                      href="/signup"
                      onClick={closeMobileMenu}
                      className={simpleHeaderBtnSecondary}
                    >
                      New Member
                    </Link>
                  </>
                )}
              </div>
            </div>

            {/* Menu row */}
            <div className="flex min-h-0 flex-1 items-center justify-end">
              <nav className="hidden items-center gap-1 uppercase lg:flex lg:gap-2 xl:gap-2.5">
                {navMenus.map((item) => {
                  const active = navReady && isNavItemActive(item, pathname);
                  const canNavigate = item.path && item.path !== "#";
                  const sectionId = item.sectionId;
                  const labelClass = `flex items-center gap-1 px-1.5 py-1 text-[15px] font-normal tracking-wide lg:px-2 xl:text-[17px] ${
                    active ? "text-white" : "text-secondary"
                  }`;
                  const label = (
                    <>
                      {item.menu_name}
                      {item.has_child === 1 && (
                        <FaChevronDown
                          className={`mt-[2px] text-[11px] transition-transform duration-300 ${openMenu === item.id ? "rotate-180" : ""}`}
                        />
                      )}
                    </>
                  );

                  return (
                    <div
                      key={item.id}
                      className={`nav-menu-item group ${active ? "nav-menu-item--active" : ""}`}
                      onMouseEnter={() =>
                        item.has_child && setOpenMenu(item.id)
                      }
                      onMouseLeave={() => item.has_child && setOpenMenu(null)}
                    >
                      {item.has_child === 1 ? (
                        <button
                          type="button"
                          aria-expanded={openMenu === item.id}
                          className={`${labelClass} cursor-default border-0 bg-transparent`}
                          onClick={() =>
                            setOpenMenu((prev) =>
                              prev === item.id ? null : item.id,
                            )
                          }
                        >
                          {label}
                        </button>
                      ) : sectionId ? (
                        <Link
                          href={`/#${sectionId}`}
                          onClick={(e) => handleSectionNav(e, sectionId)}
                          className={labelClass}
                        >
                          {label}
                        </Link>
                      ) : canNavigate ? (
                        <Link
                          href={item.path}
                          scroll={!pathMatches(pathname, item.path)}
                          onClick={(e) => handleNavClick(e, item.path)}
                          className={labelClass}
                        >
                          {label}
                        </Link>
                      ) : (
                        <span className={labelClass}>{label}</span>
                      )}

                      {item.has_child === 1 && (
                        <AnimatePresence>
                          {openMenu === item.id && (
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 10 }}
                              transition={{ duration: 0.2 }}
                              className="absolute left-0 top-full z-[100] w-64 pt-2"
                            >
                              <div className="overflow-hidden rounded-lg bg-black shadow-2xl">
                                <div className="flex flex-col divide-y divide-white/15">
                                  {item.child.map((subItem) => {
                                    const subActive =
                                      subItem.path &&
                                      pathMatches(pathname, subItem.path);
                                    return (
                                      <Link
                                        key={subItem.path}
                                        href={subItem.path}
                                        scroll={!subActive}
                                        onClick={(e) =>
                                          handleNavClick(e, subItem.path)
                                        }
                                        className={`block w-full px-4 py-2.5 text-left text-[15px] font-normal tracking-wide no-underline outline-none transition-[background-color] duration-200 hover:no-underline focus-visible:outline-none xl:text-[17px] ${
                                          subActive
                                            ? "bg-primary text-white"
                                            : "text-white/90 hover:bg-white/10 hover:text-white"
                                        }`}
                                      >
                                        {subItem.name}
                                      </Link>
                                    );
                                  })}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      )}
                    </div>
                  );
                })}
              </nav>

              <button
                type="button"
                onClick={() => setIsMobileOpen(true)}
                className="flex items-center justify-center p-2 text-secondary lg:hidden"
                aria-label="Open menu"
              >
                <FaBars size={23} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        className={`transition-[height] duration-300 ease-in-out ${headerHeightClass}`}
        aria-hidden="true"
      />

      <MobileMenu
        isOpen={isMobileOpen}
        onClose={closeMobileMenu}
        menus={navMenus}
      />
    </>
  );
}
