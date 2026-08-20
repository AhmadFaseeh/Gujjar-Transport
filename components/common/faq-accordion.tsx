"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    category: "Coverage",
    question: "Which GCC countries do you serve?",
    answer:
      "We provide logistics support across all 6 GCC countries: Oman, UAE, Saudi Arabia, Qatar, Bahrain, and Kuwait. Our headquarters is in Sohar, Oman, with regional offices and partner hubs across the Gulf.",
  },
  {
    category: "Quotes",
    question: "How can I request a quote?",
    answer:
      "You can request a quote instantly through our online quote calculator at /quote, via WhatsApp (+968 9820 3596), email (ajmalgujjar291@gmail.com), or by calling us directly. We typically respond within 30 minutes during business hours.",
  },
  {
    category: "Cargo",
    question: "What types of cargo do you transport?",
    answer:
      "We handle general cargo, palletized freight, temperature-sensitive (reefer) shipments, construction materials, industrial equipment, heavy machinery, express parcels, and oversized loads requiring special permits.",
  },
  {
    category: "Insurance",
    question: "Are shipments insured?",
    answer:
      "Yes. All shipments are coordinated with appropriate freight insurance. We work with trusted partners to protect high-value or sensitive cargo and can arrange comprehensive cargo insurance on request.",
  },
  {
    category: "Tracking",
    question: "Do you provide live shipment tracking?",
    answer:
      "Yes. Our GPS-tracked fleet provides real-time shipment updates. You can track your order using our online Tracking Portal at /tracking with your waybill number, or contact our team for instant status updates via WhatsApp.",
  },
  {
    category: "Customs",
    question: "Do you handle customs documentation?",
    answer:
      "Yes. Our experienced team handles cross-border customs coordination including Customs Declaration Forms, Certificate of Origin, Invoice, Packing List, and transit permits. We have deep expertise at Al Wajajah, Al Batha, and Abu Samra border crossings.",
  },
  {
    category: "Fleet",
    question: "What fleet vehicles do you have?",
    answer:
      "Our fleet includes Pickups (1–2T), 1-Ton, 3-Ton, 7-Ton, and 10-Ton trucks, 40ft standard and refrigerated trailers, and specialized Low Bed trailers for heavy equipment. We can match any cargo requirement.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section-divider bg-white">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-eyebrow mb-3">FAQ</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0D1F17] tracking-tight mb-4">
            Common questions about our logistics services.
          </h2>
          <p className="text-[#3A5249] text-lg leading-8">
            Here are the answers clients ask most often when planning regional freight movement.
          </p>
        </div>

        <div className="mx-auto max-w-3xl space-y-3">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? "border-[rgba(212,175,55,0.3)] bg-[rgba(212,175,55,0.03)] shadow-sm"
                    : "border-[rgba(16,35,27,0.08)] bg-[#FBFAF6]"
                }`}
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between px-6 py-5 text-left"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3 pr-4">
                    <span className="shrink-0 rounded-lg bg-[rgba(212,175,55,0.1)] border border-[rgba(212,175,55,0.2)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#D4AF37]">
                      {item.category}
                    </span>
                    <span className="text-base font-semibold text-[#0D1F17]">{item.question}</span>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#D4AF37] transition-transform duration-300 ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-[#3A5249] text-base leading-7">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
