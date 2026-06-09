"use client";

import Link from "next/link";
import { FiMapPin, FiPhone, FiMail, FiArrowUpRight } from "react-icons/fi";
import {
  ScrollReveal,
  ScrollRevealStagger,
  ScrollRevealItem,
  RevealFromLeft,
  RevealFromRight,
} from "@/components/ui/scroll-reveal";

const CONTACT = {
  address: {
    lines: [
      "Shahid Saifuddin Khaled Road",
      "Stadium Chattar, Chattogram 4000",
      "Bangladesh",
    ],
  },
  phones: [{ label: "01822-007691", href: "tel:+8801822007691" }],
  email: { label: "info@ckcl.org", href: "mailto:info@ckcl.org" },
};

const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3688.5!2d91.8312!3d22.3594!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30ada6a8c8c8c8c9%3A0x0!2sKhulshi%2C%20Chattogram!5e0!3m2!1sen!2sbd!4v1700000000000!5m2!1sen!2sbd";

const CONTACT_ITEMS = [
  {
    icon: FiMapPin,
    label: "Address",
    content: (c) =>
      c.address.lines.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      )),
  },
  {
    icon: FiPhone,
    label: "Phone",
    content: (c) =>
      c.phones.map((phone) => (
        <a
          key={phone.href}
          href={phone.href}
          className="mt-1 block text-sm font-medium text-black/80 hover:text-primary"
        >
          {phone.label}
        </a>
      )),
  },
  {
    icon: FiMail,
    label: "Email",
    content: (c) => (
      <a
        href={c.email.href}
        className="mt-1 block text-sm font-medium text-black/80 hover:text-primary"
      >
        {c.email.label}
      </a>
    ),
  },
];

export default function Location() {
  return (
    <section id="location" className="scroll-mt-24 bg-[#f7f7f7] py-10 md:py-12">
      <div className="maaleen-container">
        <ScrollReveal y={32}>
          <div className="overflow-hidden rounded-2xl border border-black/8 bg-white shadow-[0_8px_40px_rgba(0,0,0,0.04)]">
            <div className="grid lg:grid-cols-5">
              <RevealFromLeft className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-2 lg:p-10">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                    Find Us
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-black md:text-3xl">
                    Location & Contact
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-black/55">
                    Visit CKCL in Chattogram for dining, leisure, and member
                    facilities.
                  </p>
                </div>

                <ScrollRevealStagger className="mt-8 space-y-4">
                  {CONTACT_ITEMS.map(({ icon: Icon, label, content }) => (
                    <ScrollRevealItem key={label} y={20}>
                      <div className="flex gap-4 rounded-xl bg-[#fafafa] p-4">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <Icon />
                        </span>
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-black/40">
                            {label}
                          </p>
                          <div className="mt-1 text-sm leading-relaxed text-black/75">
                            {content(CONTACT)}
                          </div>
                        </div>
                      </div>
                    </ScrollRevealItem>
                  ))}
                </ScrollRevealStagger>

                <ScrollReveal delay={0.28}>
                  <Link
                    href="/contact-us"
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary hover:underline"
                  >
                    Contact page
                    <FiArrowUpRight />
                  </Link>
                </ScrollReveal>
              </RevealFromLeft>

              <RevealFromRight
                className="relative min-h-[280px] lg:col-span-3 lg:min-h-[480px]"
                delay={0.22}
              >
                <div className="absolute inset-0 lg:inset-3 lg:overflow-hidden lg:rounded-xl lg:ring-1 lg:ring-black/8">
                  <iframe
                    src={MAP_EMBED}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    title="CKCL Location Map"
                    className="h-full w-full grayscale-[20%] contrast-[1.05]"
                  />
                </div>
                <div className="pointer-events-none absolute bottom-4 left-4 rounded-lg bg-white/95 px-3 py-2 shadow-md backdrop-blur-sm lg:bottom-7 lg:left-7">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-primary">
                    CKCL
                  </p>
                  <p className="text-xs font-medium text-black/70">
                    Khulshi, Chattogram
                  </p>
                </div>
              </RevealFromRight>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
