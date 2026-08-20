"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, Search, MessageSquare, Phone } from "lucide-react";

import { PageHero } from "@/components/common/page-hero";
import { company, contactInfo } from "@/lib/constants";

const faqCategories = ["All", "General", "Routes & GCC", "Fleet & Cargo", "Tracking & Tech", "Pricing & Payment", "Customs & Borders"];

const allFaqs = [
  {
    category: "General",
    question: "Where is Gujjar Transport located and what are your operating hours?",
    answer: "Gujjar Transport is headquartered in Sohar, Oman, near the Sohar Port and Freezone corridor. Our dispatch desk and operations team operate 24 hours a day, 7 days a week to support continuous regional cargo movements.",
  },
  {
    category: "General",
    question: "How long has Gujjar Transport been in business?",
    answer: "We have been operating in the GCC since 2014, with over 12 years of hands-on experience in cross-border road freight, heavy machinery transport, and regional distribution.",
  },
  {
    category: "General",
    question: "Do you handle both domestic Oman and international GCC shipments?",
    answer: "Yes. We manage both domestic freight within Oman (Muscat, Sohar, Salalah, Nizwa, Duqm) and cross-border transport across UAE, Saudi Arabia, Qatar, Bahrain, and Kuwait.",
  },
  {
    category: "Routes & GCC",
    question: "Which GCC countries do you operate in?",
    answer: "We have active daily routes across all 6 GCC member states: Oman, the United Arab Emirates, Saudi Arabia, Qatar, Bahrain, and Kuwait.",
  },
  {
    category: "Routes & GCC",
    question: "What are the typical transit times between Oman and other GCC destinations?",
    answer: "Transit times vary by destination and border clearance: Oman to UAE takes 1–2 days; Oman to Saudi Arabia (Riyadh/Dammam) takes 2–4 days; Qatar takes 2–3 days; Bahrain takes 3–4 days; and Kuwait takes 3–5 days.",
  },
  {
    category: "Routes & GCC",
    question: "Which border crossings do your trucks use?",
    answer: "We operate through all major GCC road border posts including Al Wajajah / Khatmat Milaha (Oman–UAE), Al Batha (UAE–Saudi Arabia), Abu Samra (Saudi Arabia–Qatar), King Fahd Causeway (Saudi Arabia–Bahrain), and Al Nuwaiseeb (Saudi Arabia–Kuwait).",
  },
  {
    category: "Fleet & Cargo",
    question: "What types of vehicles are in your fleet?",
    answer: "Our modern fleet includes 40ft & 45ft Flatbed Trailers, Box Trailers, Curtain-Side (Tautliner) Trailers, Multi-Axle Low-Bed Trailers (up to 60 tons), and Refrigerated (Reefer) Trucks with continuous temperature control.",
  },
  {
    category: "Fleet & Cargo",
    question: "What is the maximum cargo weight you can transport?",
    answer: "Standard FTL trailers carry up to 25–30 metric tons. For oversized industrial machinery, our specialized low-bed trailers can accommodate heavy project loads up to 60 tons with escort permits.",
  },
  {
    category: "Fleet & Cargo",
    question: "Can you transport temperature-sensitive cargo such as food and pharma?",
    answer: "Yes. Our refrigerated fleet maintains strict temperatures between -25°C and +25°C with continuous IoT temperature telemetry, certified for food-grade and pharmaceutical cold chain standards.",
  },
  {
    category: "Tracking & Tech",
    question: "How do I track my shipment with Gujjar Transport?",
    answer: "You can track your cargo in real time using our online Tracking Portal by entering your Waybill (GT-XXXXX) or container number. You can also contact our 24/7 WhatsApp dispatch desk for instant location updates.",
  },
  {
    category: "Tracking & Tech",
    question: "Are your trucks equipped with GPS tracking?",
    answer: "Yes, 100% of our fleet is fitted with satellite-linked GPS telematics providing real-time location, speed monitoring, route deviation alerts, and electronic proof of delivery (e-POD).",
  },
  {
    category: "Customs & Borders",
    question: "Do you assist with customs clearance and documentation?",
    answer: "Yes. Our team handles Bayan system customs declarations in Oman, transit permits, commercial invoice verification, and dedicated border liaison at major GCC checkpoints to prevent holding delays.",
  },
  {
    category: "Pricing & Payment",
    question: "How do I request a rate quote for a shipment?",
    answer: "You can request an instant quote through our online Quote Request form, email our dispatch desk, or message us on WhatsApp with your cargo specifications, origin, and destination.",
  },
];

export default function FaqPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filtered = useMemo(() => {
    let list = activeCategory === "All" ? allFaqs : allFaqs.filter((f) => f.category === activeCategory);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q));
    }
    return list;
  }, [activeCategory, search]);

  return (
    <div>
      <PageHero
        eyebrow="Help Center & Knowledgebase"
        title="Frequently Asked Questions About GCC Road Logistics"
        description="Find quick answers regarding our 6-country route network, border customs documentation, vehicle payload capacities, and real-time tracking procedures."
        image="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1000&q=85"
        badgeText="24/7 Operations Knowledge"
        stats={{ label: "Knowledgebase Articles", value: "20+ Route Guides" }}
      >
        <Link href="/contact" className="btn-lime text-xs shadow-md">
          Contact Our Team
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </PageHero>

      <section className="bg-white py-20 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Search Input */}
          <div className="relative mb-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setOpenIndex(null); }}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200 text-sm sm:text-base text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#84CC16] focus:ring-2 focus:ring-[#84CC16]/20 transition-all"
              placeholder="Search logistics questions, border routes, customs..."
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-10">
            {faqCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => { setActiveCategory(cat); setOpenIndex(null); }}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                  activeCategory === cat
                    ? "bg-[#0F172A] text-[#84CC16] border border-slate-800 shadow-sm"
                    : "bg-[#F8FAFC] text-slate-600 border border-slate-200 hover:border-[#84CC16] hover:text-[#0F172A]"
                }`}
              >
                {cat}
                {cat !== "All" && (
                  <span className="ml-1.5 text-[10px] opacity-70">
                    ({allFaqs.filter((f) => f.category === cat).length})
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Results Count */}
          {search && (
            <p className="text-xs text-slate-500 mb-6 font-medium">
              {filtered.length} result{filtered.length !== 1 ? "s" : ""} for &quot;{search}&quot;
            </p>
          )}

          {/* FAQ Accordion List */}
          {filtered.length === 0 ? (
            <div className="text-center py-16 rounded-3xl bg-[#F8FAFC] border border-slate-200">
              <p className="text-lg font-bold text-[#0F172A] mb-2">No matching questions found</p>
              <p className="text-xs sm:text-sm text-slate-600 mb-6">Try a different search term or message our 24/7 dispatch desk directly.</p>
              <Link href="/contact" className="btn-lime text-xs">
                Contact Our Desk
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map((item, index) => {
                const isOpen = openIndex === index;
                return (
                  <div
                    key={item.question}
                    className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
                      isOpen
                        ? "border-[#84CC16]/60 bg-lime-50/20 shadow-sm"
                        : "border-slate-200 bg-[#F8FAFC] hover:border-slate-300"
                    }`}
                  >
                    <button
                      type="button"
                      className="flex w-full items-center justify-between px-6 py-5 text-left"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-center gap-3 pr-4">
                        <span className="shrink-0 rounded-lg bg-lime-100/80 border border-lime-300 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#4D7C0F]">
                          {item.category}
                        </span>
                        <span className="text-sm sm:text-base font-bold text-[#0F172A]">{item.question}</span>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-300 ${isOpen ? "rotate-180 text-[#4D7C0F]" : "rotate-0"}`}
                      />
                    </button>
                    <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                      <div className="overflow-hidden">
                        <p className="px-6 pb-6 text-slate-600 text-xs sm:text-sm leading-relaxed font-normal">{item.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Still Need Help Card */}
          <div className="mt-14 rounded-3xl border border-slate-200 bg-[#F8FAFC] p-8 text-center shadow-sm">
            <span className="badge-lime text-[10px] mb-2">24/7 Dispatch Desk</span>
            <p className="text-lg font-bold text-[#0F172A] mb-2">Still have a specific question about your route?</p>
            <p className="text-xs sm:text-sm text-slate-600 mb-6 font-normal max-w-xl mx-auto">
              Our regional freight coordinators in Sohar, Oman are available 24/7 for route surveys, urgent dispatches, and custom quotes.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a
                href={`https://wa.me/${company.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3.5 rounded-full bg-[#25D366] text-white font-bold text-xs hover:bg-[#20bd5a] transition-all flex items-center gap-2 shadow-md"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span>WhatsApp Operations</span>
              </a>
              <Link href="/quote" className="btn-dark text-xs px-6 py-3.5 shadow-sm">
                Get an Instant Quote
              </Link>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
