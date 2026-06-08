"use client";

import { FiMapPin, FiPhone, FiMail, FiClock } from "react-icons/fi";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export default function Location() {
  return (
    <section id="location" className="club-section scroll-mt-24 bg-white py-10 md:py-14 relative">
      <div className="maaleen-container">
        <ScrollReveal>
           <div className="text-center mb-10 flex flex-col items-center">
             <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm mb-2 block">Find Us</span>
             <h2 className="text-3xl md:text-4xl font-extrabold text-secondary uppercase tracking-tight">Location & Contact</h2>
             <div className="w-20 h-1 bg-primary mx-auto mt-4 mb-6"></div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column: Location Details */}
          <ScrollReveal y={20}>
            <div className="flex flex-col space-y-10 py-4 lg:pr-8">
              <div className="flex items-start group">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center text-primary mt-1 ">
                  <FiMapPin className="text-xl" />
                </div>
                <div className="ml-5">
                  <h3 className="text-lg font-bold text-secondary mb-2 uppercase tracking-wide">Club Address</h3>
                    <p className="text-gray-600 leading-relaxed text-sm">
                      Holding No - 1471/2184/1, Foy's Lake Road, Opposite of Ansar Sadar Doptor, Khulshi, Chattogram, Bangladesh.
                    </p>
                </div>
              </div>

              <div className="flex items-start group">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center text-primary mt-1 ">
                  <FiPhone className="text-xl" />
                </div>
                <div className="ml-5">
                <h3 className="text-lg font-bold text-secondary mb-2 uppercase tracking-wide">Phone</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  +88019 88 896 906<br />
                  +88019 70 896 905
                </p>
                </div>
              </div>

              <div className="flex items-start group">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center text-primary mt-1 ">
                  <FiMail className="text-xl" />
                </div>
                <div className="ml-5">
                  <h3 className="text-lg font-bold text-secondary mb-2 uppercase tracking-wide">Email Address</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  info@ckclbd.com
                </p>
                </div>
              </div>

             
            </div>
          </ScrollReveal>

          {/* Right Column: Google Map */}
          <ScrollReveal y={20} delay={0.1} className="h-full">
            <div className="w-full h-[300px] lg:h-[420px] rounded-md overflow-hidden shadow-[0_4px_20px_rgb(0,0,0,0.06)] border border-gray-100">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.9024424301385!2d90.39108011536287!3d23.75085818458925!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b89a05f1d8c1%3A0x6b4fb0f4949a2!2sDhaka%201215%2C%20Bangladesh!5e0!3m2!1sen!2sus!4v1628108202564!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                title="CKCL Location Map"
                className="filter contrast-[0.9] saturate-[0.8]"
              ></iframe>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
