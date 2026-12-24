"use client";

import { Button } from "@/components/ui/button";
import { Heart, Home, Scale, Laptop } from "lucide-react";

const cards = [
  {
    icon: Heart,
    heading: "97% Pass Away Without a Will",
    description:
      "Heartbreakingly, only 3% of Indians have a written Will leaving 97% of families vulnerable to impersonal statutory inheritance laws that decide their legacy for them.",
  },
  {
    icon: Home,
    heading: "66% of Civil Cases Are Family Feuds Over Inheritance",
    description:
      "66% of India's pending civil cases over 7.3 million stem from inheritance and property disputes,  choking judicial bandwidths for years.",
  },
  {
    icon: Scale,
    heading: "Over ₹2 Lakh Crore Worth of Hard-Earned Wealth, Left Unclaimed (Numbers Growing)",
    description:
      "Over ₹2 lakh crore in unclaimed assets such as dormant deposits and forgotten shares lie idle across India, often lost forever without a Will or nominations",
  },
  {
    icon: Laptop,
    heading: "If You Don’t Choose a Guardian, the Court Will",
    description:
      "As case studies estimate, in intestate cases (without a Will), courts prioritize family guardians but in up to 20% of disputed minor custody battles, unrelated appointees step in, risking family values.",
  },
];

export default function WhyWillMatters() {
  const handleReadinessClick = () => {
    document
      .getElementById("readiness")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="why-will-matters"
      className="w-full py-20 md:py-24 bg-[#23323B]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 max-w-[800px] mx-auto">
          <h2 className="text-h2 font-serif font-semibold mb-4 text-white leading-tight">
            Why does Estate Planning matter in India?</h2>
          {/* <p className="text-[#5B6673] text-lg leading-relaxed">
            Without a Will, India's succession laws decide for you. With one,
            you decide — with love, clarity, and care.
          </p> */}
        </div>

        {/* Cards Grid with Connecting Lines */}
        <div className="relative mb-16">
          {/* Curved Connection Lines - Desktop Only */}
          <svg
            className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
            style={{ opacity: 0.15 }}
          >
            {/* Horizontal line top */}
            <path
              d="M 25% 25% Q 50% 25% 75% 25%"
              stroke="#0E2A47"
              strokeWidth="2"
              fill="none"
            />
            {/* Vertical line left */}
            <path
              d="M 25% 25% Q 25% 50% 25% 75%"
              stroke="#0E2A47"
              strokeWidth="2"
              fill="none"
            />
            {/* Vertical line right */}
            <path
              d="M 75% 25% Q 75% 50% 75% 75%"
              stroke="#0E2A47"
              strokeWidth="2"
              fill="none"
            />
            {/* Horizontal line bottom */}
            <path
              d="M 25% 75% Q 50% 75% 75% 75%"
              stroke="#0E2A47"
              strokeWidth="2"
              fill="none"
            />
          </svg>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 md:grid-rows-2 gap-8 relative z-10 items-stretch">
            {cards.map((card, index) => {
              const Icon = card.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-[0_4px_20px_rgba(200,220,230,0.4)] hover:shadow-[0_8px_32px_rgba(180,210,225,0.7)] hover:scale-110 hover:-translate-y-2 transition-all duration-300 h-full"
                >
                  {/* Icon */}
                  <div className="w-16 h-16 bg-[#0E2A47]/5 rounded-full flex items-center justify-center mb-6">
                    <Icon
                      size={32}
                      className="text-[#0E2A47]"
                      strokeWidth={1.5}
                    />
                  </div>

                  {/* Heading */}
                  <h3 className="text-h4 font-serif font-semibold text-[#0E2A47] mb-4 leading-tight">
                    {card.heading}
                  </h3>

                  {/* Description */}
                  <p className="text-body text-[#5B6673] font-sans leading-relaxed mb-3">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <p className="text-xl md:text-2xl text-white font-serif mb-6">
            Every family deserves clarity. Start your Estate planning today.
          </p>
          <Button
            size="lg"
            onClick={handleReadinessClick}
            className="bg-white text-[#23323B] hover:bg-gray-50 border border-[#23323B] text-base px-8 transition-all duration-200"
          >
            Speak to a legal expert
          </Button>
        </div>
      </div>
    </section>
  );
}