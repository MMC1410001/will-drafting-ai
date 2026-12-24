"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Shield, Lock, FileCheck } from "lucide-react";

export default function HeroSection() {
  const handleReadinessClick = (e: React.MouseEvent) => {
    e.preventDefault();
    document
      .getElementById("readiness")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="w-full py-14 md:py-32 bg-white">
      <div className="max-w-content mx-auto px-4 md:px-6 ">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="space-y-2 md:space-y-4 text-center lg:text-left">
            <h1 className="text-7xl text-[#0E2A47] font-serif font-bold">
              Your Legacy Needs Assurance
            </h1>
            <div className="space-y-2">
              <p className="text-lg md:text-2xl text-[#0E2A47]">
                Inheritance disputes make up 66% of civil cases in India. Your one step can change that statistic!
              </p>
            </div>
            <div className="flex flex-col items-center lg:items-start">
              <Button
                size="lg"
                onClick={handleReadinessClick}
                className="bg-[#23323B] text-white hover:bg-[#2E3D46] text-base px-4 justify-start"
              >
                Speak to a legal expert
              </Button>

              {/* Collaboration strip */}
              <div className="flex justify-center lg:justify-start w-full">
                <div className="flex items-center text-xs sm:text-sm text-[#5B6673] flex-wrap sm:flex-nowrap">
                  <span className="whitespace-nowrap mr-1">In collaboration with</span>
                  <span className="font-semibold text-[#23323B] flex items-center">
                    <span className="whitespace-nowrap mr-4">acmefinance</span>
                  </span>
                    <img
                      src="/hero/logo.png"
                      alt="acmefinance"
                      width={25}
                      height={25}
                      className="inline-block align-middle -ml-3"
                    />
                </div>
              </div>
            </div>
          </div>

          <div className="relative w-full h-[280px] sm:h-[360px] md:h-[500px] rounded-2xl overflow-hidden transition-all duration-500">
            <Image
              src="/hero/familyy.png"
              alt="Family planning their future together"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-white/40 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
