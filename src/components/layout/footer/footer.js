"use client";

import Link from "next/link";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { SOCIAL_LINKS } from "@/lib/socialLinks";
import ClubLogo from "@/components/ui/club-logo";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about-us" },
  { label: "Facilities", href: "/facilities" },
  { label: "Membership", href: "/membership" },
  { label: "Notices", href: "/notices" },
  { label: "Contact", href: "/contact-us" },
];

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="h-1 bg-primary" />

      <div className="maaleen-container pt-12 pb-5 md:pt-16 md:pb-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <ClubLogo className="h-11 sm:h-12" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">
              Chittagong Khulshi Club Ltd. — a place to eat, play, and relax with
              dining, leisure, and member facilities in Chattogram.
            </p>
            <div className="mt-6 flex gap-2">
              {SOCIAL_LINKS.map(({ Icon, href, label }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-primary hover:bg-primary hover:text-white"
                >
                  <Icon className="text-sm" />
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              Explore
            </h3>
            <nav className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
              {QUICK_LINKS.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  className="text-sm text-white/55 transition-colors hover:text-white"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              Contact
            </h3>
            <address className="mt-4 space-y-4 text-sm not-italic text-white/55">
              <p className="flex gap-3">
                <FiMapPin className="mt-0.5 shrink-0 text-primary" />
                <span>
                  Shahid Saifuddin Khaled Road
                  <br />
                  Stadium Chattar, Chattogram 4000
                </span>
              </p>
              <p className="flex items-center gap-3">
                <FiPhone className="shrink-0 text-primary" />
                <a href="tel:+8801822007691" className="hover:text-white">
                  01822-007691
                </a>
              </p>
              <p className="flex items-center gap-3">
                <FiMail className="shrink-0 text-primary" />
                <a href="mailto:info@ckcl.org" className="hover:text-white">
                  info@ckcl.org
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-white/35">
            © 2026 Chittagong Khulshi Club Ltd. All rights reserved.
          </p>
          <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-white/30">
            Eat · Play · Relax
          </p>
        </div>
      </div>
    </footer>
  );
}
