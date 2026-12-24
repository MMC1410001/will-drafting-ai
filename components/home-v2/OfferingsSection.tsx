import Link from "next/link";
import Image from "next/image";
import { FileText, Shield, FileCheck, Gift, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

function safeGetPrimary(list: typeof offerings) {
  if (!Array.isArray(list)) return null;
  return list.find((o) => o && o.available) ?? null;
}

function safeGetUpcoming(
  list: typeof offerings,
  primary: (typeof offerings)[number] | null
) {
  if (!Array.isArray(list)) return [] as unknown as typeof offerings;
  return list.filter((o) => o && o !== primary);
}

const offerings = [
  {
    icon: FileText,
    title: "Will Creation & Advisory",
    description:
      "Our legal expert will connect with you to understand your wishes, family priorities, and assets. Basis the same the expert would guide you through creating a legally valid Will. We offer end-to-end support: from personalized advice to the final Will document everything explained in simple language.",
    available: true,
  },
  {
    icon: Shield,
    title: "Trust Deed",
    description:
      "Get expert guidance on setting up a trust to protect and manage your wealth for future generations.",
    available: false,
  },
  {
    icon: FileCheck,
    title: "Power of Attorney",
    description:
      "Appoint the right person to act on your behalf with a clearly drafted and legally valid Power of Attorney.",
    available: false,
  },
  {
    icon: Gift,
    title: "Gift Deeds",
    description:
      "Transfer property or assets the right way with legally compliant documents and expert support.",
    available: false,
  },
] as const;

export default function OfferingsSection() {
  const primaryOffering = safeGetPrimary(offerings);
  const upcomingOfferings = safeGetUpcoming(offerings, primaryOffering);
  const PrimaryIcon = primaryOffering?.icon;

  return (
    <section id="offerings" className="w-full py-16 bg-[#23323B]">
      <div className="max-w-content mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-h2 font-serif font-semibold mb-4 text-white">
            Everything you need for a complete estate plan
          </h2>
        </div>

        {primaryOffering ? (
          <div className="mb-10">
            <div className="rounded-xl border border-[#2E3D46] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:shadow-[0_4px_14px_rgba(0,0,0,0.25)] transition-shadow duration-300 px-6 pt-6 pb-7 sm:px-8 sm:pt-8 sm:pb-9">
              <div className="flex flex-col items-start gap-4">
                <div className="flex items-start gap-4 mb-2">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#23323B]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    {PrimaryIcon && (
                      <PrimaryIcon
                        className="text-[#23323B]"
                        size={28}
                        strokeWidth={1.8}
                      />
                    )}
                  </div>
                  <div>
                    <h3 className="text-h3 font-serif font-semibold text-[#23323B] mb-1">
                      {primaryOffering.title}
                    </h3>
                    <p className="text-body-sm text-[#5B6673]">
                      Simple. Guided. Legally sound.
                    </p>
                  </div>
                </div>

                <p className="text-body text-[#5B6673] mb-4 leading-relaxed">
                  {primaryOffering.description}
                </p>

                <div className="w-full">
                  {/* Price - Left aligned */}
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-h2 font-bold text-[#23323B]">
                      ₹999
                    </span>
                    <span className="text-body-sm font-semibold text-slate-600">
                      pay post consultation
                    </span>
                  </div>

                  {/* Button - Left aligned */}
                  <div className="flex justify-start w-full mb-1">
                    <Link href="#readiness" className="inline-block">
                      <Button
                        size="lg"
                        className="bg-[#23323B] text-white hover:bg-[#2E3D46] text-base px-4 justify-start"
                        style={{ color: "#ffffff" }}
                      >
                        Speak to a legal expert
                      </Button>
                    </Link>
                  </div>

                  {/* Logo text - Very close to button */}
                  <div className="flex justify-start w-full">
                    <div className="flex items-center text-xs sm:text-sm text-[#5B6673] flex-wrap sm:flex-nowrap">
                      <span className="whitespace-nowrap mr-1">
                        In collaboration with
                      </span>
                      <span className="font-semibold text-[#23323B] flex items-center">
                        <span className="whitespace-nowrap mr-4">
                          acmefinance
                        </span>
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
            </div>
          </div>
        ) : null}

        {upcomingOfferings.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {upcomingOfferings.map((offering, index) => {
              const Icon = offering?.icon;
              return (
                <div
                  key={`${offering?.title ?? "offering"}-${index}`}
                  className="bg-white px-6 pt-6 pb-4 rounded-xl border border-gray-200 relative h-full shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_14px_rgba(0,0,0,0.06)] transition-shadow duration-300"
                >
                  <div className="flex justify-start mb-3">
                    <Badge
                      variant="secondary"
                      className="text-[10px] sm:text-xs px-2.5 py-1 rounded-full font-medium text-gray-600 bg-gray-200 shadow-none border-none"
                    >
                      Coming Soon
                    </Badge>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#23323B]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      {Icon ? (
                        <Icon
                          size={24}
                          className="text-[#23323B]"
                          strokeWidth={1.5}
                        />
                      ) : (
                        <div className="w-6 h-6 rounded bg-[#23323B]/20" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-[#23323B] font-serif mb-1">
                        {offering?.title ?? "TBA"}
                      </h3>
                      <p className="text-[#5B6673] mb-3">
                        {offering?.description ??
                          "Details will be announced soon."}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
