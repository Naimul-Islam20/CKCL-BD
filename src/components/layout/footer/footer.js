"use client";

import Link from "next/link";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { SOCIAL_LINKS } from "@/lib/socialLinks";
import ClubLogo from "@/components/ui/club-logo";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about-us" },
  { label: "Facilities", href: "/facilities" },
  { label: "Membership", href: "/membership" },
  { label: "Media Center", href: "/media-center" },
  { label: "Resource", href: "/resource" },
  { label: "Notices", href: "/notices" },
  { label: "Contact Us", href: "/contact-us" },
];

export default function Footer() {
  return (
    <footer className="border-t-4 border-primary bg-white">
      <div className="maaleen-container py-12 md:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <ClubLogo className="h-12 sm:h-14" />
            <p className="mt-5 max-w-md text-sm leading-relaxed text-black/60">
              Chittagong Khulshi Club Ltd. — dining, leisure, events, and member
              facilities in Chattogram.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {SOCIAL_LINKS.map(({ Icon, href, label }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-gray-50 text-secondary transition-colors hover:border-primary hover:bg-primary hover:text-white"
                >
                  <Icon className="text-sm" />
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              Quick Links
            </h3>
            <nav className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {QUICK_LINKS.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  className="text-sm text-secondary/80 transition-colors hover:text-primary"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              Contact
            </h3>
            <address className="mt-4 space-y-4 text-sm not-italic text-secondary/80">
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
                <a
                  href="tel:+8801822007691"
                  className="transition-colors hover:text-primary"
                >
                  01822-007691
                </a>
              </p>
              <p className="flex items-center gap-3">
                <FiMail className="shrink-0 text-primary" />
                <a
                  href="mailto:info@ckcl.org"
                  className="transition-colors hover:text-primary"
                >
                  info@ckcl.org
                </a>
              </p>
            </address>
          </div>
        </div>

        <ScrollReveal>
          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-gray-100 pt-6 sm:flex-row">
            <p className="text-xs text-black/45">
              © 2026 Chittagong Khulshi Club Ltd. All rights reserved.
            </p>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-black/35">
              Eat · Play · Relax
            </p>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}
