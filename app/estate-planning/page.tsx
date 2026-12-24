"use client";

import { Metadata } from "next";
import { FileText, Shield, Gift, FileCheck } from "lucide-react";
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const estatePlanningTypes = [
  {
    id: "will",
    icon: FileText,
    title: "Will",
    description:
      "A legal document that specifies how your assets will be distributed after your passing.",
    details: [
      "Must be in writing and signed by you and two witnesses",
      "Can be changed or revoked at any time during your lifetime",
      "Goes through probate process after your passing",
      "Essential for anyone with assets or dependents",
    ],
    quickSummary:
      "Think of a Will as your final wishes written down. It tells everyone who gets what after you're gone. Every adult should have one, regardless of wealth. It prevents family disputes and ensures your loved ones are protected according to your wishes.",
  },
  {
    id: "trust",
    icon: Shield,
    title: "Trust",
    description:
      "A legal arrangement where assets are managed by trustees for the benefit of your chosen beneficiaries.",
    details: [
      "Can be created during your lifetime (living trust) or through your Will",
      "Provides privacy as it doesn't go through public probate",
      "Offers more control over how and when assets are distributed",
      "Beneficial for large estates, minor children, or special needs dependents",
    ],
    quickSummary:
      "A Trust is like a protective box for your assets. You put assets in, appoint trusted managers (trustees), and set rules for how beneficiaries receive benefits. It's more flexible than a Will and keeps your affairs private. Ideal for families wanting long-term asset protection.",
  },
  {
    id: "gift-deed",
    icon: Gift,
    title: "Gift Deed",
    description:
      "A legal document that transfers ownership of property or assets to another person during your lifetime.",
    details: [
      "Transfer takes effect immediately upon registration",
      "Once executed, generally cannot be revoked",
      "May have favorable tax treatment for gifts to close relatives",
      "Requires stamp duty and registration in most states",
    ],
    quickSummary:
      "A Gift Deed lets you give property or assets to loved ones right now, not after death. It's permanent once done, so think carefully. Popular for parents transferring property to children. The receiver gets it immediately, and special tax rules apply for family gifts.",
  },
  {
    id: "poa",
    icon: FileCheck,
    title: "Power of Attorney",
    description:
      "A legal document authorizing someone to act on your behalf in financial or medical matters.",
    details: [
      "Can be general (broad powers) or specific (limited to certain acts)",
      "Durable POA remains valid even if you become incapacitated",
      "Automatically terminates upon your passing",
      "Essential for medical and financial planning",
    ],
    quickSummary:
      "A Power of Attorney is your safety net if you can't make decisions due to illness or absence. You choose someone you trust to handle finances, medical choices, or both. It's not about death—it's about ensuring someone can help you during difficult times. Everyone should have one.",
    comingSoon: true,
  },
];

export default function HowItWorksPage() {
  const [showQuickSummary, setShowQuickSummary] = useState<
    Record<string, boolean>
  >({});

  const toggleQuickSummary = (id: string) => {
    setShowQuickSummary((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <>
      <div className="w-full">
        <section className="w-full py-20 bg-gray-50">
          <div className="max-w-content mx-auto px-6 text-center">
            <h1 className="mb-6 text-[#23323B] text-4xl font-serif">
              How Estate Planning Works
            </h1>
            <p className="text-lg text-[#3B4A52] max-w-3xl mx-auto">
              Understanding your options is the first step to protecting your
              family. Explore each estate planning instrument and how it can
              serve your needs.
            </p>
          </div>
        </section>

        <section className="w-full py-16">
          <div className="max-w-content mx-auto px-6">
            <Accordion type="single" collapsible className="space-y-4">
              {estatePlanningTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <AccordionItem
                    key={type.id}
                    value={type.id}
                    className="border border-brand-divider rounded-lg px-6 bg-white"
                  >
                    <AccordionTrigger className="hover:no-underline py-6">
                      <div className="flex items-center gap-4 text-left">
                        <div className="w-12 h-12 bg-brand-blue/5 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon
                            size={24}
                            className="text-brand-blue"
                            strokeWidth={1.5}
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <h3 className="text-2xl font-serif text-[#23323B]">
                              {type.title}
                            </h3>
                            {/* {type.comingSoon && (
                              <span className="text-[10px] md:text-xs text-white bg-gradient-to-r from-indigo-500 to-cyan-500 font-medium px-3 py-1 rounded-full shadow-sm">
                                Coming Soon
                              </span>
                            )} */}
                          </div>
                          <p className="text-base text-[#3B4A52] mt-1">
                            {type.description}
                          </p>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pb-6">
                      <div className="space-y-6 mt-4">
                        <div>
                          <h4 className="font-medium mb-3 text-brand-blue">
                            Key Features:
                          </h4>
                          <ul className="space-y-2">
                            {type.details.map((detail, index) => (
                              <li key={index} className="flex gap-3">
                                <span className="text-brand-blue mt-1">•</span>
                                <span className="text-[#3B4A52]">{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* <div>
                          <button
                            onClick={() => toggleQuickSummary(type.id)}
                            className="text-brand-blue hover:opacity-80 transition-opacity text-sm font-medium mb-3"
                          >
                            {showQuickSummary[type.id] ? "Hide" : "Show"} Quick
                            Summary
                          </button>

                          {showQuickSummary[type.id] && (
                            <div className="bg-brand-blue/5 border border-brand-blue/20 rounded-md p-4">
                              <p className="text-[#23323B]">
                                {type.quickSummary}
                              </p>
                            </div>
                          )}
                        </div> */}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </div>
        </section>

        <section className="w-full py-20 bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-serif text-[#23323B] mb-4">
                Why Estate Planning Matters in India
              </h2>
              <p className="text-lg text-[#3B4A52] max-w-2xl mx-auto">
                Understanding the critical role of estate planning in protecting your family's future
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              <div className="relative group">
                <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 h-full border border-slate-100">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-3xl font-bold text-white">67%</span>
                  </div>
                  <h3 className="text-xl font-semibold text-[#23323B] mb-3">
                    Without a Will
                  </h3>
                  <p className="text-[#3B4A52] leading-relaxed">
                    Of Indian families face property disputes due to lack of proper estate planning
                  </p>
                </div>
              </div>

              <div className="relative group">
                <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 h-full border border-slate-100">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-3xl font-bold text-white">₹5L</span>
                  </div>
                  <h3 className="text-xl font-semibold text-[#23323B] mb-3">
                    Average Legal Cost
                  </h3>
                  <p className="text-[#3B4A52] leading-relaxed">
                    Families spend on legal battles over inheritance without proper documentation
                  </p>
                </div>
              </div>

              <div className="relative group">
                <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 h-full border border-slate-100">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-3xl font-bold text-white">3-7</span>
                  </div>
                  <h3 className="text-xl font-semibold text-[#23323B] mb-3">
                    Years in Court
                  </h3>
                  <p className="text-[#3B4A52] leading-relaxed">
                    Average duration of property disputes in Indian courts without a valid Will
                  </p>
                </div>
              </div>

              <div className="relative group">
                <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 h-full border border-slate-100">
                  <div className="w-16 h-16 bg-gradient-to-br from-violet-500 to-violet-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-3xl font-bold text-white">85%</span>
                  </div>
                  <h3 className="text-xl font-semibold text-[#23323B] mb-3">
                    Family Harmony
                  </h3>
                  <p className="text-[#3B4A52] leading-relaxed">
                    Of families report peace of mind after completing their estate plan
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              <div className="space-y-6">
                <h3 className="text-3xl font-serif text-[#23323B]">
                  Protect What Matters Most
                </h3>
                <div className="space-y-4">
                  <div className="flex gap-4 items-start group cursor-pointer">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-blue-200 transition-colors">
                      <Shield className="text-blue-600" size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#23323B] mb-1">Secure Your Family's Future</h4>
                      <p className="text-[#3B4A52]">Ensure your loved ones are protected and provided for according to your wishes</p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start group cursor-pointer">
                    <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-200 transition-colors">
                      <FileCheck className="text-emerald-600" size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#23323B] mb-1">Avoid Family Disputes</h4>
                      <p className="text-[#3B4A52]">Clear documentation prevents conflicts and lengthy court battles among heirs</p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start group cursor-pointer">
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-orange-200 transition-colors">
                      <Gift className="text-orange-600" size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#23323B] mb-1">Tax Planning Benefits</h4>
                      <p className="text-[#3B4A52]">Optimize inheritance tax and ensure efficient wealth transfer to beneficiaries</p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start group cursor-pointer">
                    <div className="w-12 h-12 bg-violet-100 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-violet-200 transition-colors">
                      <FileText className="text-violet-600" size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#23323B] mb-1">Customized Legacy</h4>
                      <p className="text-[#3B4A52]">Create a plan that reflects your unique values, priorities, and family needs</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="https://images.pexels.com/photos/3184460/pexels-photo-3184460.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Indian family planning together"
                    className="w-full h-[500px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    <p className="text-lg font-medium">
                      "Planning today ensures peace tomorrow"
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-12 shadow-lg border border-slate-100">
              <div className="text-center max-w-3xl mx-auto">
                <h3 className="text-3xl font-serif text-[#23323B] mb-4">
                  Ready to Start Your Estate Plan?
                </h3>
                <p className="text-[#3B4A52] text-lg mb-8">
                  Get your personalized guide to understand which estate planning tools are right for your unique family situation.
                </p>
                <Button
                  onClick={() => (window.location.href = "/#readiness")}
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all"
                >
                  Speak to a Legal Expert
                </Button>
                <p className="text-sm text-[#3B4A52] mt-4">
                  Free consultation • No obligation • Confidential
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
