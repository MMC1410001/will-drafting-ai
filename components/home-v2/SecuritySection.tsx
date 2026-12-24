"use client";

import { Shield, Lock, CheckCircle } from "lucide-react";

const securityFeatures = [
  {
    icon: Shield,
    title: "Minimal Data",
    description: "We believe in keeping things simple — and private. We collect only what’s necessary to connect you with our legal experts: your email and phone number. No unnecessary details, no hidden data collection just what’s essential to help you get started securely.",
  },
  {
    icon: Lock,
    title: "Encrypted Access",
    description: "Your personal information stays yours. All data shared with us is fully encrypted, both in transit and at rest. Only authorised team members and your assigned lawyer can access your details ensuring your information remains secure, always.",
  },
  {
    icon: CheckCircle,
    title: "Vetted Lawyers",
    description: "Every lawyer you interact with through Acmewill.ai is carefully vetted for expertise and authenticity. Your consultations remain completely confidential, and your data is never shared or sold for third-party marketing. You’re in safe, professional hands  every step of the way.",
  },
];

export default function SecuritySection() {
  return (
    <section
      id="security"
      className="relative py-24 bg-[#F8FAFC]"
    >
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-h2 font-serif font-semibold mb-14 text-[#1E2E36] tracking-wide">
          Security & Trust
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-6">
          {securityFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group text-center bg-white shadow-[0_4px_20px_rgba(200,220,230,0.4)] rounded-2xl py-10 px-6 hover:shadow-[0_6px_28px_rgba(180,210,225,0.6)] transition-all duration-300"
              >
                <div className="w-16 h-16 bg-[#E9F3FA] rounded-full flex items-center justify-center mx-auto mb-5">
                  <Icon
                    size={28}
                    className="text-[#3C5663]"
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="text-h4 font-serif font-semibold mb-2 text-[#1E2E36]">
                  {feature.title}
                </h3>
                <p className="text-body-sm text-[#526773] leading-relaxed max-w-xs mx-auto">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        <p className="text-center text-sm text-[#7A8E98] mt-10">
          At Acmewill.ai, your privacy and peace of mind come first. Every step of your will-planning journey is designed with the highest standards of confidentiality and data protection.
        </p>
      </div>
    </section>
  );
}
