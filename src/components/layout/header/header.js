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

export default function Header() {
  const { isAuthenticated } = useDemoCustomer();
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [openMenu, setOpenMenu] = useState(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const hasHeaderBg = !isHomePage || isScrolled || isMobileOpen;

  const closeMobileMenu = useCallback(() => setIsMobileOpen(false), []);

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
    { id: 3, menu_name: "kingpin fastivals", path: "#", has_child: 0 },
    { id: 4, menu_name: "Eat & Drink", path: "#", has_child: 0 },
    { id: 5, menu_name: "Gaming", path: "/gaming", has_child: 0 },
    { id: 6, menu_name: "Shop", path: "/shop", has_child: 0 },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-50 py-1 text-white transition-[background-color,box-shadow] duration-300 md:py-2 ${
          hasHeaderBg ? "bg-black shadow-md" : "bg-transparent shadow-none"
        }`}
      >
        <div className="maaleen-container flex flex-col gap-1 md:gap-1.5">
          {/* Top row: Sign In · Private Dining · Book an Event · Hotline */}
          <div className="w-full flex flex-col items-end gap-1.5 sm:gap-2 min-h-[32px] py-0.5">
            <div className="hidden lg:flex flex-wrap justify-end items-center gap-2 shrink-0">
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
                href="/booking/private-dining"
                onClick={closeMobileMenu}
                className={simpleHeaderBtn}
              >
                Private Dining
              </Link>
              <Link
                href="/booking/event"
                onClick={closeMobileMenu}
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

            <div className="lg:hidden flex flex-wrap justify-end items-center gap-x-2 gap-y-1 w-full max-w-full">
              {isAuthenticated ? (
                <Link
                  href="/dashboard"
                  onClick={closeMobileMenu}
                  className="text-xs font-bold uppercase tracking-widest text-white shrink-0"
                >
                  Dashboard
                </Link>
              ) : (
                <Link
                  href="/login"
                  onClick={closeMobileMenu}
                  className="text-xs font-bold uppercase tracking-widest text-white shrink-0"
                >
                  Sign In
                </Link>
              )}
              <span className="text-white/40 text-xs select-none" aria-hidden>
                ·
              </span>
              <Link
                href="/booking/private-dining"
                onClick={closeMobileMenu}
                className="text-xs font-bold uppercase tracking-widest text-white shrink-0"
              >
                Private Dining
              </Link>
              <span className="text-white/40 text-xs select-none" aria-hidden>
                ·
              </span>
              <Link
                href="/booking/event"
                onClick={closeMobileMenu}
                className="text-xs font-bold uppercase tracking-widest text-white shrink-0"
              >
                Book an Event
              </Link>
              <span className="w-full sm:w-auto sm:ml-6 text-end sm:text-left text-xs font-normal uppercase tracking-wide text-white tabular-nums">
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
                const active = isNavItemActive(item, pathname);
                return (
                <div
                  key={item.id}
                  className={`relative group h-full flex items-center rounded-lg border-[1.5px] ${
                    active ? "border-primary bg-primary" : "border-white"
                  }`}
                  onMouseEnter={() => item.has_child && setOpenMenu(item.id)}
                  onMouseLeave={() => item.has_child && setOpenMenu(null)}
                >
                  <Link
                    href={item.path}
                    className="px-1.5 lg:px-2.5 py-1 text-[15px] xl:text-[17px] font-normal text-white tracking-wide flex items-center gap-1"
                  >
                    {item.menu_name}
                    {item.has_child === 1 && (
                      <FaChevronDown className={`text-[11px] mt-[2px] transition-transform duration-300 ${openMenu === item.id ? 'rotate-180' : ''}`} />
                    )}
                  </Link>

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
