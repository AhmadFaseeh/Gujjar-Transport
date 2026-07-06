"use client";

import { useState } from "react";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/common/section-heading";

const faqs = [
  {
    question: "Which GCC countries do you serve?",
    answer:
      "We provide logistics support across the UAE, Saudi Arabia, Oman, Qatar, Bahrain, and Kuwait with regional routing and border coordination.",
  },
  {
    question: "How can I request a quote?",
    answer:
      "You can request a quote through our contact form, email, or WhatsApp. We will respond with a tailored transport proposal quickly.",
  },
  {
    question: "What cargo do you transport?",
    answer:
      "We handle general cargo, palletized freight, temperature-sensitive shipments, construction materials, and heavy equipment transport.",
  },
  {
    question: "Are shipments insured?",
    answer:
      "Yes. We coordinate appropriate insurance options and work with trusted partners to protect high-value or sensitive cargo.",
  },
  {
    question: "Do you provide tracking?",
    answer:
      "Yes. Our team provides shipment tracking updates and proactive communication throughout the transport journey.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-b border-[#10231b]/10 bg-white">
      <Container className="py-20">
        <SectionHeading
          eyebrow="FAQ"
          title="Common questions about our logistics services."
          description="Here are the answers clients ask most often when planning regional freight movement."
          align="center"
          className="mx-auto"
        />

        <div className="mx-auto mt-12 max-w-3xl space-y-4">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={item.question} className="overflow-hidden rounded-[1.25rem] border border-[#10231b]/10 bg-[#fffdfa] shadow-sm">
                <button
                  type="button"
                  className="flex w-full items-center justify-between px-6 py-5 text-left"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                >
                  <span className="text-lg font-semibold text-[#10231b]">{item.question}</span>
                  <span className="text-2xl font-light text-[#b08a2d]">{isOpen ? "−" : "+"}</span>
                </button>
                <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-base leading-7 text-[#4b5d56]">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
