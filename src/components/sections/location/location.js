"use client";

import { FiMapPin, FiPhone, FiMail } from "react-icons/fi";
import {
  ScrollReveal,
  ScrollRevealStagger,
  ScrollRevealItem,
} from "@/components/ui/scroll-reveal";
import SectionHeader from "@/components/ui/section-header";

const CONTACT_ITEMS = [
  {
    icon: FiMapPin,
    title: "Club Address",
    text: "Holding No - 1471/2184/1, Foy's Lake Road, Opposite of Ansar Sadar Doptor, Khulshi, Chattogram, Bangladesh.",
  },
  {
    icon: FiPhone,
    title: "Phone",
    text: "+88019 88 896 906\n+88019 70 896 905",
  },
  {
    icon: FiMail,
    title: "Email Address",
    text: "info@ckclbd.com",
  },
];

export default function Location() {
  return (
    <section
      id="location"
      className="club-section relative scroll-mt-24 bg-white py-10 md:py-14"
    >
      <div className="maaleen-container">
        <SectionHeader eyebrow="Find Us" title="Location & Contact" />

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <ScrollRevealStagger className="flex flex-col gap-10 py-4 lg:pr-8">
            {CONTACT_ITEMS.map(({ icon: Icon, title, text }) => (
              <ScrollRevealItem key={title} x={-16} y={0}>
                <div className="group flex items-start">
                  <div className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gray-100 bg-white text-primary shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                    <Icon className="text-xl" />
                  </div>
                  <div className="ml-5">
                    <h3 className="mb-2 text-lg font-bold uppercase tracking-wide text-secondary">
                      {title}
                    </h3>
                    <p className="whitespace-pre-line text-sm leading-relaxed text-gray-600">
                      {text}
                    </p>
                  </div>
                </div>
              </ScrollRevealItem>
            ))}
          </ScrollRevealStagger>

          <ScrollReveal x={20} y={0} delay={0.35} className="h-full">
            <div className="h-[300px] overflow-hidden rounded-md border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.06)] lg:h-[420px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.9024424301385!2d90.39108011536287!3d23.75085818458925!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b89a05f1d8c1%3A0x6b4fb0f4949a2!2sDhaka%201215%2C%20Bangladesh!5e0!3m2!1sen!2sus!4v1628108202564!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="CKCL Location Map"
                className="contrast-[0.9] saturate-[0.8] filter"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
