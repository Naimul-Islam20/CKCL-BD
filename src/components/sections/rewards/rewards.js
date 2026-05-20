"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { FiCheck, FiAward } from "react-icons/fi";
import {
  ScrollReveal,
  ScrollRevealItem,
  ScrollRevealStagger,
} from "@/components/ui/scroll-reveal";
import AnimatedButton from "@/components/ui/annimation_button";
import KingpinCardLogo from "@/components/ui/kingpin-card-logo";
import {
  REWARD_CARD_TIERS,
  formatBDT,
  getRewardTierById,
} from "@/components/booking/bookingData";
import MembershipFlowModal from "@/components/membership/membership-flow-modal";
import { useDemoCustomer } from "@/context/DemoCustomerContext";

const cardStyles = {
  silver: "from-zinc-500 via-zinc-300 to-zinc-500 text-zinc-900",
  gold: "from-[#BF953F] via-[#FCF6BA] to-[#B38728] text-[#5d4037]",
  platinum: "from-[#111111] via-[#3f3f46] to-[#0a0a0a] text-white",
  family: "from-[#155e75] via-[#67e8f9] to-[#0f766e] text-white",
};

const Rewards = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isAuthenticated } = useDemoCustomer();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  const handleApply = (card) => {
    if (isAuthenticated) {
      router.push(`/membership/payment?plan=${card.id}`);
    } else {
      setSelectedPlan(card);
      setModalOpen(true);
    }
  };

  return (
    <section className="min-w-0 overflow-hidden bg-gray-50 pt-8 pb-10 font-sans text-[#1a1a1a] sm:pt-10 sm:pb-12 md:pt-16 md:pb-16">
      <div className="maaleen-container">
        {/* Header */}
        <ScrollReveal className="mb-10 text-center md:mb-12">
          <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.4em] text-secondary">
            KINGPIN REWARD CARD
          </h2>
          <h3 className="text-2xl font-bold uppercase leading-tight text-primary sm:text-3xl md:text-4xl">
            Rewards & Loyalty
          </h3>
        </ScrollReveal>

        <ScrollRevealStagger
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4"
          stagger={0.12}
        >
          {REWARD_CARD_TIERS.map((card) => (
            <ScrollRevealItem key={card.id} y={36}>
            <div
              className="group flex cursor-pointer flex-col overflow-hidden rounded-lg border border-gray-100 bg-white shadow transition-all duration-500"
            >
              {/* Top Card Part */}
              <div
                className={`relative flex h-48 flex-col justify-between overflow-hidden bg-gradient-to-tr px-3 pt-5 pb-4 md:h-56 md:px-4 md:pt-6 md:pb-5 ${cardStyles[card.id]}`}
              >
                <div className="flex justify-between items-start relative z-10">
                  <div
                    className={`flex items-center gap-2 ${card.textColor} opacity-90`}
                  >
                    <FiAward className="w-5 h-5" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">
                      {card.highlight}
                    </span>
                  </div>
                  <KingpinCardLogo cardId={card.id} className="h-4 w-auto md:h-5" />
                </div>

                <div className="relative z-10">
                  <h4 className="text-2xl font-bold uppercase">
                    {card.title}
                  </h4>
                  <p
                    className={`mt-1 text-xs font-bold uppercase tracking-wider ${card.textColor} opacity-90`}
                  >
                    {formatBDT(card.annualFeeBDT)} / year
                  </p>
                  <div
                    className={`mt-2 text-[8px] font-bold tracking-[3px] uppercase ${card.textColor} opacity-50`}
                  >
                    1234 5678 9012 3456
                  </div>
                </div>
              </div>

              {/* Bottom Details Part (Joined) */}
              <div className="flex flex-grow flex-col px-3 pt-5 pb-4 md:px-4 md:pt-6 md:pb-5">
                <h5 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4 md:mb-3 text-primary">
                  Membership Benefits
                </h5>
                <ul className="mb-4 space-y-3 md:space-y-4">
                  {[card.discountLabel, card.bonusLabel, card.facilityLabel]
                    .filter(Boolean)
                    .map((feature, fIndex) => (
                      <li
                        key={fIndex}
                        className="flex items-start gap-2 md:gap-3"
                      >
                        <FiCheck className="w-3.5 h-3.5 text-green-500 mt-0.5 shrink-0" />
                        <span className="text-gray-600 text-[12px] md:text-[13px] font-semibold leading-tight">
                          {feature}
                        </span>
                      </li>
                    ))}
                </ul>

                <div className="mt-auto block">
                  <AnimatedButton
                    onClick={() => handleApply(card)}
                    className="w-full !border-[#1a1a1a] !bg-[#1a1a1a] !py-2 !text-[10px] !tracking-[0.12em] !text-white !shadow-none transition-colors duration-200 hover:!border-[#1a1a1a] hover:!bg-[#111111] hover:!shadow-none"
                  >
                    Apply {card.title}
                  </AnimatedButton>
                </div>
              </div>
            </div>
            </ScrollRevealItem>
          ))}
        </ScrollRevealStagger>
      </div>

      <MembershipFlowModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        plan={selectedPlan}
      />
    </section>
  );
};

export default Rewards;
