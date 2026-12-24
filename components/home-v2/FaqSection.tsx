"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "I already have nominees named in my assets. Why do I need to make a Will?",
    answer:
    "Nominees merely hold assets in custody until they are claimed by the rightful heirs or legatees. It is often misunderstood but nominees are required to distribute assets among legal heirs in the absence of a Will  per the applicable personal succession law. When the nominee and beneficiary are the same, there is no conflict. However, if they differ, a Will becomes crucial, as the legatee’s right prevails. To prevent disputes, it’s best to align nominees with legatees wherever possible."
  },
  {
    question: "My family structure is fairly simple and vanilla. Should I still make a Will?",
    answer:
      "Even with a simple family structure, having a Will ensures smooth asset transfer. Without one, the family faces the costly and time-consuming process of obtaining Letters of Administration, Succession Certificates, or Legal Heirship Certificates.",
  },
  {
    question: "Can I create a joint Will with my spouse?",
    answer:
      "Joint Wills with spouses are generally not recommended due to technical complexities, as they take effect only after both individuals pass away. Instead, it is advisable for each spouse to create a separate Will, naming the other as the primary beneficiary and specifying contingent beneficiaries thereafter.",
  },
  {
    question: "Should I register my Will?",
    answer:
      "While not legally mandatory, registering a Will is advisable. Both registered and unregistered Wills hold equal legal validity and are proven through witnesses. However, a registered Will provides added security, especially if its authenticity is challenged or if the original is lost, as a copy can be obtained from the Sub-Registrar’s office.",
  },
  {
    question: "Would registration eliminate the chances of my Will getting challenged?",
    answer:
      "No, registration does not eliminate the possibility of challenges. A registered Will can still be contested. However, registration strengthens its authenticity and provides additional evidentiary value in case of disputes.",
  },
  {
    question: "Should legatees inherit equally?",
    answer:
      "The primary purpose of creating a Will is to allow an individual to distribute their estate as they see fit, beyond the default provisions of personal succession laws. Therefore, unequal distribution of assets is allowed under a Will.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      className="relative py-24 "
      style={{
        background: "white",
      }}
    >
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-h2 font-serif font-semibold text-[#1E2E36] mb-12 tracking-wide">
          Frequently Asked Questions
        </h2>

        <div className="text-left space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white border border-[#D8E4EA] rounded-xl shadow-[0_3px_14px_rgba(200,220,230,0.4)]"
            >
              <button
                className="w-full flex justify-between items-center py-5 px-6 text-left text-lg text-[#1E2E36] font-serif"
                onClick={() =>
                  setActiveIndex(activeIndex === index ? null : index)
                }
              >
                {faq.question}
                <ChevronDown
                  size={20}
                  className={`transition-transform duration-300 ${
                    activeIndex === index ? "rotate-180" : ""
                  } text-[#3C5663]`}
                />
              </button>

              {activeIndex === index && (
                <div className="px-6 pb-5 text-[#526773] text-sm leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
