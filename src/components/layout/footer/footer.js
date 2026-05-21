"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import {
  ScrollReveal,
  ScrollRevealItem,
  ScrollRevealStagger,
} from "@/components/ui/scroll-reveal";

const SOCIAL_LINKS = [
  {
    Icon: FaFacebookF,
    href: "https://www.facebook.com/Kingpin",
    label: "Facebook",
  },
  {
    Icon: FaInstagram,
    href: "https://www.instagram.com/kingpin_play/",
    label: "Instagram",
  },
  {
    Icon: FaLinkedinIn,
    href: "https://www.linkedin.com/company/kingpin",
    label: "LinkedIn",
  },
  {
    Icon: FaYoutube,
    href: "https://www.youtube.com/user/KingpinBowlingAus",
    label: "YouTube",
  },
];

const COMPANY_LINKS = [
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Press", href: "/press" },
  { label: "Investors", href: "/investors" },
];

export default function Footer() {
  return (
    <footer className="w-full overflow-hidden bg-secondary text-white">
      <div className="maaleen-container pt-12 pb-0 md:pt-16">
        <ScrollRevealStagger
          className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12 lg:gap-16"
          stagger={0.14}
        >
          <ScrollRevealItem y={28}>
          <div className="flex flex-col gap-5">
            <Link href="/" className="inline-block w-fit">
              <Image
                src="/KingPin-Logo-White.png"
                alt="Kingpin"
                width={280}
                height={91}
                className="h-14 w-auto object-contain object-left sm:h-16 md:h-[4.5rem]"
              />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-white/70">
              Kingpin is your ultimate destination for high-energy entertainment
              and premium hospitality — bowling, gaming, dining, and
              unforgettable experiences for everyone.
            </p>
            <div className="flex flex-wrap gap-3">
              {SOCIAL_LINKS.map(({ Icon, href, label }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors duration-200 hover:border-primary hover:bg-primary-hover hover:text-white"
                >
                  <Icon className="text-base" />
                </Link>
              ))}
            </div>
          </div>
          </ScrollRevealItem>

          <ScrollRevealItem y={28}>
          <div className="flex flex-col gap-5">
            <h3 className="text-base font-bold uppercase tracking-widest text-white md:text-lg">
              Contact
            </h3>
            <div>
              <p className="mb-2 text-base font-bold text-white md:text-lg">
                Address
              </p>
              <address className="not-italic text-base leading-relaxed text-white/70 md:text-lg">
                Shahid Saifuddin Khaled Road, Stadium Chattar
                <br />
                Chattogram, Bangladesh-4000
              </address>
            </div>
            <div>
              <p className="mb-2 text-base font-bold text-white md:text-lg">
                Phone number
              </p>
              <a
                href="tel:+8801822007691"
                className="text-base text-white/70 transition-colors hover:text-primary md:text-lg"
              >
                01822-007691
              </a>
            </div>
            <div>
              <p className="mb-2 text-base font-bold text-white md:text-lg">
                Email
              </p>
              <a
                href="mailto:info@kingpin.com"
                className="text-base text-white/70 transition-colors hover:text-primary md:text-lg"
              >
                info@kingpin.com
              </a>
            </div>
          </div>
          </ScrollRevealItem>

          <ScrollRevealItem y={28}>
          <div className="flex flex-col gap-5">
            <h3 className="text-base font-bold uppercase tracking-widest text-white md:text-lg">
              Company
            </h3>
            <nav className="flex flex-col gap-4">
              {COMPANY_LINKS.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  className="text-base text-white/70 transition-colors hover:text-primary md:text-lg"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
          </ScrollRevealItem>
        </ScrollRevealStagger>
      </div>

      <div className="mt-10 w-full border-t border-white/10 md:mt-12">
        <div className="maaleen-container pt-4 pb-3 md:pt-5 md:pb-4">
          <ScrollReveal y={16}>
            <p className="text-center text-sm text-white/50 md:text-base">
              © 2026 Kingpin. All Rights Reserved.
            </p>
          </ScrollReveal>
        </div>
      </div>
    </footer>
  );
}
