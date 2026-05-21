"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { 
  HiOutlineSquares2X2, 
  HiOutlineCalendarDays, 
  HiOutlineTicket, 
  HiOutlineCake, 
  HiOutlineCreditCard,
  HiOutlineUser,
  HiOutlineArrowLeftOnRectangle,
  HiBars3BottomLeft,
  HiXMark
} from "react-icons/hi2";
import { useState, useEffect } from "react";
import { useDemoCustomer } from "@/context/DemoCustomerContext";

const NAV_ITEMS = [
  { name: "Dashboard Overview", href: "/dashboard", icon: HiOutlineSquares2X2 },
  { name: "Event Booking", href: "/dashboard/event", icon: HiOutlineCake },
  { name: "Dining Booking", href: "/dashboard/dining", icon: HiOutlineCalendarDays },
  { name: "Arcade Booking", href: "/dashboard/arcade", icon: HiOutlineTicket },
  { name: "Membership", href: "/dashboard/membership", icon: HiOutlineCreditCard },
];

const SECONDARY_NAV = [
  { name: "Profile", href: "/dashboard/profile", icon: HiOutlineUser },
];

export default function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { markSignedOut } = useDemoCustomer();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  const handleLogout = () => {
    markSignedOut();
    setIsMobileOpen(false);
    router.push("/");
  };

  return (
    <>
      {!isMobileOpen && (
        <div className="fixed left-3 top-16 z-50 lg:hidden">
          <button
            type="button"
            onClick={() => setIsMobileOpen(true)}
            className="rounded-xl border border-primary bg-white p-2.5 text-primary  transition-colors hover:text-primary/80"
            aria-label="Open menu"
            aria-expanded={false}
          >
            <HiBars3BottomLeft size={24} />
          </button>
        </div>
      )}

      {isMobileOpen && (
        <div className="fixed right-3 top-20 z-50 lg:hidden">
          <button
            type="button"
            onClick={() => setIsMobileOpen(false)}
            className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-600 shadow-sm transition-colors hover:text-slate-900"
            aria-label="Close menu"
          >
            <HiXMark size={22} />
          </button>
        </div>
      )}

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileOpen(false)}
            className="fixed inset-0 bg-slate-900/20 backdrop-blur-[2px] z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex h-screen w-[280px] flex-col border-r border-white/10 bg-black text-white transition-transform duration-300 ease-in-out lg:sticky lg:top-0 lg:z-30 lg:translate-x-0 ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex shrink-0 items-center justify-end border-b border-white/10 px-4 py-4 lg:hidden">
          <button
            type="button"
            onClick={() => setIsMobileOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Close menu"
          >
            <HiXMark size={24} />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-4 pb-4 pt-4 lg:pt-6">
          <div>
            <nav className="space-y-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 font-semibold transition-all duration-200
                      ${isActive 
                        ? "bg-primary text-white" 
                        : "text-white/85 hover:bg-white/10 hover:text-white"}
                    `}
                  >
                    <item.icon size={22} className={`${isActive ? "text-white" : "text-white/60"} shrink-0`} />
                    <span className="text-base font-semibold">{item.name}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div>
            <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-white/50">
              Settings
            </p>
            <nav className="space-y-1.5">
              {SECONDARY_NAV.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 font-semibold transition-all duration-200
                      ${isActive 
                        ? "bg-primary text-white" 
                        : "text-white/85 hover:bg-white/10 hover:text-white"}
                    `}
                  >
                    <item.icon size={22} className={`${isActive ? "text-white" : "text-white/60"} shrink-0`} />
                    <span className="text-base font-semibold">{item.name}</span>
                  </Link>
                );
              })}
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 font-semibold text-[#f61703] transition-all duration-200 hover:bg-[#f61703]/15 hover:text-[#f61703]"
              >
                <HiOutlineArrowLeftOnRectangle size={22} className="shrink-0 text-[#f61703]" />
                <span className="text-base font-semibold text-[#f61703]">Log out</span>
              </button>
            </nav>
          </div>
        </div>
      </aside>
    </>
  );
}
