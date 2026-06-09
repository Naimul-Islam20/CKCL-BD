"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useDemoCustomer } from "@/context/DemoCustomerContext";
import { isNavItemActive, pathMatches } from "@/lib/navActive";
import { SOCIAL_LINKS } from "@/lib/socialLinks";

const MobileMenu = ({ isOpen, onClose, menus }) => {
  const pathname = usePathname();
  const { isAuthenticated } = useDemoCustomer();
  const [navReady, setNavReady] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => setNavReady(true), []);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const handleNavClick = (e, href) => {
    if (href && href !== "#" && pathMatches(pathname, href)) e.preventDefault();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 cursor-default border-0 bg-black/50 p-0 backdrop-blur-sm"
            onClick={onClose}
            aria-label="Close menu"
          />

          <motion.div
            ref={menuRef}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="fixed top-0 right-0 z-50 flex h-full w-[min(100vw,20rem)] flex-col bg-white shadow-2xl sm:w-80"
          >
            <div className="flex items-center justify-between border-b border-black/8 px-5 py-4">
              <span className="text-sm font-semibold uppercase tracking-widest text-black/40">
                Menu
              </span>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full text-black/60 hover:bg-black/5"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-3 py-4">
              <ul className="space-y-1">
                {menus.map((menu) => {
                  const active = navReady && isNavItemActive(menu, pathname);
                  return (
                    <li key={menu.id}>
                      <Link
                        href={menu.path}
                        scroll={!pathMatches(pathname, menu.path)}
                        onClick={(e) => handleNavClick(e, menu.path)}
                        className={`block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                          active
                            ? "bg-primary/10 text-primary"
                            : "text-black/75 hover:bg-black/[0.03]"
                        }`}
                      >
                        {menu.menu_name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="space-y-4 border-t border-black/8 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <div className="flex gap-2">
                {SOCIAL_LINKS.map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-black/60 hover:border-primary hover:text-primary"
                  >
                    <Icon className="text-sm" />
                  </a>
                ))}
              </div>
              {isAuthenticated ? (
                <Link
                  href="/dashboard"
                  onClick={(e) => handleNavClick(e, "/dashboard")}
                  className="btn-primary flex min-h-11 items-center justify-center rounded-full text-xs font-semibold uppercase tracking-wider"
                >
                  Dashboard
                </Link>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/login"
                    onClick={(e) => handleNavClick(e, "/login")}
                    className="flex min-h-11 items-center justify-center rounded-full border border-black/10 text-xs font-semibold uppercase tracking-wider text-black/70"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/signup"
                    onClick={(e) => handleNavClick(e, "/signup")}
                    className="btn-primary flex min-h-11 items-center justify-center rounded-full text-xs font-semibold uppercase tracking-wider"
                  >
                    Join Club
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
