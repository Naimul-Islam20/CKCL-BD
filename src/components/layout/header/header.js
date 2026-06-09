"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaBars } from "react-icons/fa";
import MobileMenu from "./mobileMenu";
import { useDemoCustomer } from "@/context/DemoCustomerContext";
import { isNavItemActive, pathMatches } from "@/lib/navActive";
import ClubLogo from "@/components/ui/club-logo";

const NAV_ITEMS = [
  { id: 1, menu_name: "Home", path: "/" },
  { id: 2, menu_name: "About", path: "/about-us" },
  { id: 3, menu_name: "Facilities", path: "/facilities" },
  { id: 4, menu_name: "Membership", path: "/membership" },
  { id: 5, menu_name: "Media", path: "/media-center" },
  { id: 6, menu_name: "Resource", path: "/resource" },
  { id: 7, menu_name: "Contact", path: "/contact-us" },
];

export default function Header() {
  const { isAuthenticated } = useDemoCustomer();
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [navReady, setNavReady] = useState(false);

  const closeMobileMenu = useCallback(() => setIsMobileOpen(false), []);

  const handleNavClick = useCallback(
    (e, href) => {
      if (href && href !== "#" && pathMatches(pathname, href))
        e.preventDefault();
      closeMobileMenu();
    },
    [closeMobileMenu, pathname],
  );

  useEffect(() => setNavReady(true), []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-white/95 shadow-sm backdrop-blur-md">
        <div className="maaleen-container flex h-16 items-center justify-between gap-4 sm:h-[4.25rem]">
          <ClubLogo onClick={closeMobileMenu} className="h-10 sm:h-11" />

          <nav className="hidden items-center gap-1 lg:flex xl:gap-2">
            {NAV_ITEMS.map((item) => {
              const active = navReady && isNavItemActive(item, pathname);
              return (
                <Link
                  key={item.id}
                  href={item.path}
                  scroll={!pathMatches(pathname, item.path)}
                  onClick={(e) => handleNavClick(e, item.path)}
                  className={`relative px-3 py-2 text-[13px] font-medium tracking-wide transition-colors xl:text-sm ${
                    active
                      ? "text-primary"
                      : "text-black/70 hover:text-black"
                  }`}
                >
                  {item.menu_name}
                  {active && (
                    <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-primary" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            {isAuthenticated ? (
              <Link
                href="/dashboard"
                onClick={closeMobileMenu}
                className="rounded-full bg-primary px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-opacity hover:opacity-90"
              >
                Dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={closeMobileMenu}
                  className="rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider text-black/70 transition-colors hover:text-primary"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  onClick={closeMobileMenu}
                  className="rounded-full bg-primary px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-opacity hover:opacity-90"
                >
                  Join Club
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsMobileOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-black lg:hidden"
            aria-label="Open menu"
          >
            <FaBars size={20} />
          </button>
        </div>
      </header>

      <div className="h-16 sm:h-[4.25rem]" aria-hidden="true" />

      <MobileMenu
        isOpen={isMobileOpen}
        onClose={closeMobileMenu}
        menus={NAV_ITEMS.map((item) => ({ ...item, has_child: 0 }))}
      />
    </>
  );
}
