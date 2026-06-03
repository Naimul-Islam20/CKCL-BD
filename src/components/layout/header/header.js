"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { FaChevronDown, FaBars } from "react-icons/fa";
import MobileMenu from "./mobileMenu";
import { AnimatePresence, motion } from "framer-motion";

import { useDemoCustomer } from "@/context/DemoCustomerContext";
import { isNavItemActive, pathMatches } from "@/lib/navActive";
import {
  HOME_NAV_SECTIONS,
  RESERVE_SECTIONS,
  scrollToSection,
} from "@/lib/scrollToSection";

export default function Header() {
  const { isAuthenticated } = useDemoCustomer();
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [openMenu, setOpenMenu] = useState(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [navReady, setNavReady] = useState(false);

  const hasHeaderBg = !isHomePage || isScrolled || isMobileOpen;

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
      setIsScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const simpleHeaderBtn =
    "btn-primary inline-flex min-w-0 shrink-0 items-center justify-center rounded-lg px-2 py-1 text-xs font-bold uppercase tracking-widest xl:text-sm";

  // New Menu Items
  const navMenus = [
    { id: 1, menu_name: "Home", path: "/", has_child: 0 },
    {
      id: 2,
      menu_name: "Parties & Events",
      path: "#",
      has_child: 1,
      child: [
        { name: "Birthday Parties", path: "/birthday-parties" },
        { name: "Class Party", path: "/class-party" },
        { name: "Work Gatherings", path: "/work-gatherings" },
        { name: "Meetings", path: "/meetings" },
      ],
    },
    {
      id: 4,
      menu_name: "Eat & Drink",
      path: "#",
      sectionId: HOME_NAV_SECTIONS.eatDrink,
      has_child: 0,
    },
    {
      id: 5,
      menu_name: "Gaming",
      path: "#",
      sectionId: HOME_NAV_SECTIONS.gaming,
      has_child: 0,
    },
    {
      id: 3,
      menu_name: "kingpin fastivals",
      path: "#",
      sectionId: HOME_NAV_SECTIONS.festivals,
      has_child: 0,
    },
    {
      id: 6,
      menu_name: "Shop",
      path: "#",
      sectionId: HOME_NAV_SECTIONS.shop,
      has_child: 0,
    },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-50 py-1 text-white transition-[background-color,box-shadow] duration-300 md:py-2 ${
          hasHeaderBg ? "bg-black shadow-md" : "bg-transparent shadow-none"
        }`}
      >
        <div className="maaleen-container flex flex-col gap-1 md:gap-1.5">
          {/* Top row: desktop only — Sign In · Private Dining · Book an Event · Hotline */}
          <div className="hidden w-full flex-col items-end gap-1.5 py-0.5 lg:flex lg:min-h-[32px] lg:gap-2">
            <div className="flex w-full flex-wrap items-center justify-end gap-2 shrink-0">
              {isAuthenticated ? (
                <Link
                  href="/dashboard"
                  onClick={closeMobileMenu}
                  className={simpleHeaderBtn}
                >
                  Dashboard
                </Link>
              ) : (
                <Link
                  href="/login"
                  onClick={closeMobileMenu}
                  className={simpleHeaderBtn}
                >
                  Sign In
                </Link>
              )}
              <Link
                href={`/#${RESERVE_SECTIONS.privateDining}`}
                onClick={(e) =>
                  handleSectionNav(e, RESERVE_SECTIONS.privateDining)
                }
                className={simpleHeaderBtn}
              >
                Private Dining
              </Link>
              <Link
                href={`/#${RESERVE_SECTIONS.bookEvent}`}
                onClick={(e) => handleSectionNav(e, RESERVE_SECTIONS.bookEvent)}
                className={simpleHeaderBtn}
              >
                Book an Event
              </Link>
              <span className="ml-6 md:ml-8 text-xs xl:text-sm font-normal uppercase tracking-wide text-white whitespace-nowrap tabular-nums shrink-0">
                Hotline:{" "}
                <a
                  href="tel:+8801822007691"
                  className="text-white no-underline"
                >
                  01822007691
                </a>
              </span>
            </div>
          </div>

          {/* Main row: logo left · nav */}
          <div className="w-full flex items-center justify-between min-h-[48px] md:min-h-[56px]">
            <div className="select-none shrink-0">
              <Link
                href="/"
                onClick={closeMobileMenu}
                className="relative block leading-none"
              >
                <Image
                  src="/KingPin-Logo-White.png"
                  alt="Kingpin"
                  width={280}
                  height={91}
                  className="h-10 w-auto sm:h-11 md:h-12 lg:h-14 max-w-[200px] sm:max-w-[228px] lg:max-w-[280px] object-contain object-left"
                  priority
                />
              </Link>
            </div>

            <div className="hidden lg:flex items-center gap-4 xl:gap-5 shrink-0">
              <nav className="flex items-center justify-end space-x-2 lg:space-x-4 xl:space-x-4 uppercase">
                {/* 
              {menus.map((menu) => (
                <div
                  key={menu.id}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(menu.id)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <Link
                    href={menu.path && menu.path !== "" ? menu.path : "#"}
                    className="flex items-center gap-1 px-2 py-2 text-white hover:text-[#C27D2A] transition"
                  >
                    {menu.menu_name}
                    {menu.has_child === 1 && (
                      <FaChevronDown className="text-[10px] mt-[2px]" />
                    )}
                  </Link>
                  ...
                </div>
              ))}
              */}

                {navMenus.map((item) => {
                  const active = navReady && isNavItemActive(item, pathname);
                  const canNavigate = item.path && item.path !== "#";
                  const sectionId = item.sectionId;
                  const labelClass =
                    "px-1.5 lg:px-2.5 py-1 text-[15px] xl:text-[17px] font-normal text-white tracking-wide flex items-center gap-1";
                  const label = (
                    <>
                      {item.menu_name}
                      {item.has_child === 1 && (
                        <FaChevronDown
                          className={`text-[11px] mt-[2px] transition-transform duration-300 ${openMenu === item.id ? "rotate-180" : ""}`}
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
                          className={`${labelClass} cursor-default bg-transparent border-0`}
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

                      {/* Dropdown Menu */}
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
                                        className={`block w-full py-2.5 px-4 text-left text-[15px] xl:text-[17px] font-normal tracking-wide no-underline transition-[background-color] duration-200 outline-none hover:no-underline focus-visible:outline-none ${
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
            </div>

            <div className="lg:hidden">
              <button
                type="button"
                onClick={() => setIsMobileOpen(true)}
                className="flex items-center justify-center p-2 text-white"
                aria-label="Open menu"
              >
                <FaBars size={23} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar Menu */}
      <MobileMenu
        isOpen={isMobileOpen}
        onClose={closeMobileMenu}
        menus={navMenus}
      />
    </>
  );
}
