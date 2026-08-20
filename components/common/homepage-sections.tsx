"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Plus,
  Minus,
  Truck,
  Package,
  Thermometer,
  Wrench,
  Zap,
  Map,
  CheckCircle2,
  TrendingUp,
  Boxes,
  ShieldCheck,
  Award,
} from "lucide-react";

import { company, contactInfo, gccCountries } from "@/lib/constants";

// 3 Main Highlight Showcase Cards with Real Photography
const showcaseCards = [
  {
    title: "Cross-Border GCC Freight (FTL)",
    category: "Full Truckload",
    tagColor: "bg-white/30 text-white backdrop-blur-md border border-white/40",
    description: "Dedicated full trailer loads with direct sealed transit connecting Oman, UAE, Saudi Arabia, Qatar, Bahrain, and Kuwait.",
    imageUrl: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=85",
    href: "/services",
  },
  {
    title: "Temperature-Controlled Reefer",
    category: "Cold Chain Freight",
    tagColor: "bg-[#84CC16] text-[#070D1E] font-bold",
    description: "Advanced refrigerated & chiller trucks maintaining -25°C to +25°C with 24/7 continuous IoT temperature telemetry.",
    imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85",
    href: "/services",
    featured: true,
  },
  {
    title: "Heavy Equipment & Low-Bed Haulage",
    category: "Specialized Road Cargo",
    tagColor: "bg-white/30 text-white backdrop-blur-md border border-white/40",
    description: "Multi-axle low-bed and flatbed transport for oversized industrial machinery, construction cranes, and heavy project cargo.",
    imageUrl: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1200&q=80",
    href: "/services",
  },
];

// Expanded 6-service grid
const expandedServices = [
  {
    icon: Truck,
    title: "Full Truck Load (FTL)",
    description: "Dedicated truck capacity with sealed direct routes across all 6 GCC countries.",
    tag: "High Capacity",
  },
  {
    icon: Package,
    title: "Less Than Truck Load (LTL)",
    description: "Cost-effective cargo consolidation with scheduled weekly cross-border departures.",
    tag: "Consolidation",
  },
  {
    icon: Thermometer,
    title: "Temperature-Controlled",
    description: "Reefer fleet maintaining -25°C to +25°C with continuous IoT temperature logging.",
    tag: "Cold Chain",
  },
  {
    icon: Wrench,
    title: "Heavy Equipment Hauling",
    description: "Specialized low-bed trailers, oversize road permits, and escort management.",
    tag: "Specialized",
  },
  {
    icon: Map,
    title: "Cross-Border GCC Customs",
    description: "Expert clearance at Al Wajajah, Al Batha, and Abu Samra border checkpoints.",
    tag: "Customs Clear",
  },
  {
    icon: Zap,
    title: "Express Hot-Shot Delivery",
    description: "Urgent same-day dispatch and dedicated direct drivers for critical deadlines.",
    tag: "Priority",
  },
];

// FAQ items
const referenceFaqs = [
  {
    question: "What is your real-time tracking system?",
    answer:
      "Our delivery automation platform provides enterprises with live GPS telemetry, waybill status updates, driver contact details, and electronic proof of delivery.",
  },
  {
    question: "When can I expect my road shipment to arrive?",
    answer:
      "Transit times vary by route: Sohar to Dubai takes 4–6 hours, Sohar to Riyadh takes 14–16 hours, and Dubai to Doha takes 8–10 hours including standard border customs clearance.",
  },
  {
    question: "What happens if I need to cancel or reschedule?",
    answer:
      "Cancellations made 24 hours prior to vehicle dispatch are processed free of charge. You can easily modify, reschedule, or cancel bookings via our 24/7 WhatsApp operations desk.",
  },
  {
    question: "How do you manage cross-border GCC customs clearance?",
    answer:
      "Our dedicated customs brokerage team verifies commercial invoices, packing lists, SABER certificates, and transit declarations prior to border arrival to eliminate delays at Al Wajajah and Al Batha.",
  },
  {
    question: "What types of cargo can your fleet transport?",
    answer:
      "We handle general palletized goods, FMCG products, pharmaceutical cold chain cargo, construction equipment, oversized machinery, and hazardous materials across Oman and the GCC.",
  },
];

export function HomepageSections() {
  const [activeFaq, setActiveFaq] = useState<number>(1);

  return (
    <div className="bg-white text-[#0F172A]">
    
      <section className="py-20 lg:py-28 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-3.5 py-1 rounded-full bg-slate-200/80 text-slate-700 text-xs font-bold mb-3">
              Fleet Capabilities
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] mb-4">
              Comprehensive Road Freight & Logistics Services
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We coordinate the end-to-end storage, road transportation, and cross-border customs clearance of goods from manufacturing facilities to final destinations across the Gulf.
            </p>
          </div>

          {/* 3 Showcase Photography Cards */}
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-16">
            {showcaseCards.map((card) => (
              <Link
                key={card.category}
                href={card.href}
                className="group relative h-[380px] sm:h-[430px] rounded-[2.25rem] overflow-hidden p-7 flex flex-col justify-between shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
              >
                {/* Background Image with Zoom on Hover */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
                  style={{ backgroundImage: `url('${card.imageUrl}')` }}
                />

                {/* Dark Gradient Overlay for Maximum Legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#070D1E] via-[#070D1E]/50 to-black/30" />

                {/* Top Circular Arrow Button */}
                <div className="relative z-10 flex justify-end">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md border border-white/30 transition-all duration-300 group-hover:bg-[#84CC16] group-hover:text-[#070D1E] group-hover:scale-110 shadow-lg">
                    <ArrowUpRight className="h-5 w-5 stroke-[2.5]" />
                  </div>
                </div>

                {/* Bottom Content & Tag */}
                <div className="relative z-10">
                  <span className={`inline-block px-3.5 py-1 rounded-full text-xs font-semibold mb-3 shadow-md ${card.tagColor}`}>
                    {card.category}
                  </span>
                  <h3 className="text-xl font-extrabold text-white leading-snug mb-2 group-hover:text-[#84CC16] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-200 line-clamp-2 leading-relaxed font-medium">
                    {card.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* Detailed Capabilities Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {expandedServices.map((svc) => (
              <div
                key={svc.title}
                className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md hover:border-[#84CC16] transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-[#0F172A]">
                    <svc.icon className="h-5 w-5 text-[#0284C7]" />
                  </div>
                  <span className="badge-soft-blue text-[10px]">{svc.tag}</span>
                </div>
                <h4 className="text-base font-bold text-[#0F172A] mb-1.5">{svc.title}</h4>
                <p className="text-xs leading-relaxed text-slate-500">{svc.description}</p>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* =========================================================================
          SECTION 2: EXPANSION & ENTERPRISE SOLUTIONS
      ========================================================================= */}
      <section className="py-20 lg:py-28 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-6">
              <span className="text-xs font-bold text-[#0284C7] mb-2 block uppercase tracking-wider">
                Enterprise Logistics
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mb-6 leading-tight">
                Reliable Road Transport That Enables Your Business to Expand
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8">
                Gujjar Transport offers custom road logistics solutions designed to streamline, protect, and scale your regional supply chain. We help businesses seamlessly move goods between Oman and the entire GCC.
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-10">
                <Link href="/about" className="btn-lime text-xs sm:text-sm shadow-md">
                  About Gujjar Transport
                </Link>
                <Link
                  href="/services"
                  className="px-6 py-3 rounded-full border border-slate-300 text-xs sm:text-sm font-bold text-[#0F172A] hover:bg-slate-50 transition-all"
                >
                  Explore All Services
                </Link>
              </div>

              {/* Highlights */}
              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-100">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#84CC16] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-[#0F172A]">Cross-Border Certified</h4>
                    <p className="text-xs text-slate-500">Customs clearance across 6 GCC nations</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#84CC16] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-[#0F172A]">Live Telematics</h4>
                    <p className="text-xs text-slate-500">Continuous GPS & temperature sensors</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Bento Box */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                
                {/* 3000+ Experience Stat Card */}
                <div className="col-span-2 sm:col-span-1 rounded-[2rem] bg-gradient-to-br from-[#0F172A] to-[#1E293B] p-7 text-white flex flex-col justify-between min-h-[260px] shadow-xl">
                  <div>
                    <span className="badge-lime text-[10px] mb-3">Workforce Scale</span>
                    <h3 className="text-4xl sm:text-5xl font-extrabold text-white mt-2">
                      3,000+
                    </h3>
                    <p className="text-sm text-slate-300 font-medium mt-2">
                      Experienced logistics personnel & verified regional drivers
                    </p>
                  </div>
                  <div className="flex items-center gap-2 pt-4 border-t border-white/10 text-xs text-[#84CC16] font-bold">
                    <TrendingUp className="h-4 w-4" />
                    <span>99.2% On-Time Delivery Reliability</span>
                  </div>
                </div>

                {/* Logistics Specialist Photo Card */}
                <div className="col-span-2 sm:col-span-1 rounded-[2rem] overflow-hidden relative min-h-[260px] shadow-xl border border-slate-200 group">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('https://images.unsplash.com/photo-1586528116493-a029325540fa?auto=format&fit=crop&w=800&q=80')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/40 to-transparent" />
                  <div className="relative z-10 h-full p-6 flex flex-col justify-end text-white">
                    <span className="inline-block px-2.5 py-1 rounded-md bg-[#84CC16] text-[#070D1E] text-[10px] font-bold w-max mb-1.5">
                      Operations Team
                    </span>
                    <h4 className="text-base font-bold text-white leading-tight">
                      Certified Dispatchers & Drivers
                    </h4>
                  </div>
                </div>

                {/* Fleet Card */}
                <div className="col-span-2 rounded-[2rem] bg-[#F8FAFC] border border-slate-200 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F172A] text-[#84CC16] shrink-0">
                      <Truck className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-[#0F172A]">50+ Active Heavy Fleet Units</h4>
                      <p className="text-xs text-slate-500">Pickups, 3T, 10T, 40ft Trailers, Reefer & Low-bed</p>
                    </div>
                  </div>
                  <Link href="/fleet" className="btn-dark text-xs py-2.5 px-5 shrink-0 shadow-sm">
                    View Fleet
                  </Link>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>


      {/* =========================================================================
          SECTION 3: FREQUENTLY ASKED QUESTIONS
      ========================================================================= */}
      <section className="py-20 lg:py-28 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Warehouse Photo Box */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs font-bold text-[#0284C7] mb-2 block uppercase tracking-wider">
                  FAQ & Support
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mb-4 leading-tight">
                  Frequently Asked Questions About Road Freight
                </h2>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Have questions about our GCC routes, customs clearance, or booking process? Find answers to common inquiries below.
                </p>
              </div>

              {/* Warehouse Operations Photo Box */}
              <div className="rounded-[2.25rem] overflow-hidden shadow-xl border border-slate-200 relative min-h-[300px] flex flex-col justify-end p-8 text-white group">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url('https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=800&q=80')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070D1E] via-[#070D1E]/70 to-transparent" />
                
                <div className="relative z-10">
                  <span className="badge-lime text-[10px] mb-2">24/7 Operations Desk</span>
                  <h3 className="text-lg font-bold text-white mb-2">
                    Need Direct Freight Assistance?
                  </h3>
                  <p className="text-xs text-slate-300 mb-5 leading-relaxed">
                    Speak directly with our regional road dispatch desk in Sohar, Oman.
                  </p>
                  <a
                    href={`https://wa.me/${company.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Chat with Gujjar Transport on WhatsApp"
                    className="btn-lime text-xs w-full justify-center shadow-lg gap-2"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                    </svg>
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Accordion */}
            <div className="lg:col-span-7 space-y-3">
              {referenceFaqs.map((faq, idx) => {
                const isOpen = activeFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className={`rounded-2xl transition-all duration-300 overflow-hidden ${
                      isOpen
                        ? "bg-[#0F172A] text-white shadow-xl border border-[#0F172A]"
                        : "bg-white text-[#0F172A] border border-slate-200/90 hover:border-slate-300"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveFaq(isOpen ? -1 : idx)}
                      className="w-full px-6 py-5 flex items-center justify-between text-left gap-4"
                    >
                      <span className="text-sm sm:text-base font-bold">
                        {faq.question}
                      </span>
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-full shrink-0 transition-colors ${
                          isOpen
                            ? "bg-[#84CC16] text-[#070D1E]"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {isOpen ? <Minus className="h-4 w-4 stroke-[3]" /> : <Plus className="h-4 w-4 stroke-[2.5]" />}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/10 font-normal">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </section>


      {/* =========================================================================
          SECTION 4: LATEST INDUSTRY ARTICLES & ROUTE GUIDES
      ========================================================================= */}
      <section className="py-20 lg:py-28 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold text-[#0284C7] mb-2 block uppercase tracking-wider">
                Industry Insights
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                Latest Road Transport Guides & GCC Updates
              </h2>
            </div>
            <Link href="/network" className="btn-dark text-xs shrink-0 shadow-sm">
              View All Guides
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* 3-Column Editorial Grid for Guides */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Guide Card 1 */}
            <Link
              href="/network"
              className="group rounded-[2rem] overflow-hidden bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
            >
              <div>
                <div className="h-52 relative overflow-hidden bg-slate-100">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070D1E]/70 via-transparent to-transparent opacity-60" />
                  <div className="absolute top-4 left-4">
                    <span className="inline-block px-3 py-1 rounded-full bg-[#0F172A]/85 backdrop-blur-md text-[#84CC16] text-[11px] font-bold border border-white/10 shadow-md">
                      Fleet Economics
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="text-[11px] text-slate-400 font-semibold mb-2">
                    GCC Road Transport • March 2026
                  </div>
                  <h3 className="text-base font-extrabold text-[#0F172A] leading-snug mb-2 group-hover:text-[#4D7C0F] transition-colors">
                    Two proven methods for reducing cross-border trucking expenses and increasing GCC fleet productivity.
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-normal line-clamp-2">
                    Strategic fuel telemetry, scheduled route consolidation, and automated customs pre-clearance techniques.
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-slate-100 text-xs">
                <span className="text-slate-400 font-medium">6 min read</span>
                <span className="text-[#4D7C0F] font-bold flex items-center gap-1 group-hover:underline">
                  Read Guide <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>

            {/* Guide Card 2 */}
            <Link
              href="/network"
              className="group rounded-[2rem] overflow-hidden bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
            >
              <div>
                <div className="h-52 relative overflow-hidden bg-slate-100">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?auto=format&fit=crop&w=800&q=80')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070D1E]/70 via-transparent to-transparent opacity-60" />
                  <div className="absolute top-4 left-4">
                    <span className="inline-block px-3 py-1 rounded-full bg-[#0F172A]/85 backdrop-blur-md text-[#84CC16] text-[11px] font-bold border border-white/10 shadow-md">
                      GPS Telematics
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="text-[11px] text-slate-400 font-semibold mb-2">
                    Route Intelligence • March 2026
                  </div>
                  <h3 className="text-base font-extrabold text-[#0F172A] leading-snug mb-2 group-hover:text-[#4D7C0F] transition-colors">
                    How GPS route optimization and fuel telemetry cut Oman-to-Saudi Arabia road transit times.
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-normal line-clamp-2">
                    Optimizing driver shifts, monitoring Al Batha border queues, and proactive highway routing.
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-slate-100 text-xs">
                <span className="text-slate-400 font-medium">5 min read</span>
                <span className="text-[#4D7C0F] font-bold flex items-center gap-1 group-hover:underline">
                  Read Guide <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>

            {/* Guide Card 3 */}
            <Link
              href="/network"
              className="group rounded-[2rem] overflow-hidden bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
            >
              <div>
                <div className="h-52 relative overflow-hidden bg-slate-100">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070D1E]/70 via-transparent to-transparent opacity-60" />
                  <div className="absolute top-4 left-4">
                    <span className="inline-block px-3 py-1 rounded-full bg-[#0F172A]/85 backdrop-blur-md text-[#84CC16] text-[11px] font-bold border border-white/10 shadow-md">
                      Cold Chain Standards
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="text-[11px] text-slate-400 font-semibold mb-2">
                    Reefer Logistics • March 2026
                  </div>
                  <h3 className="text-base font-extrabold text-[#0F172A] leading-snug mb-2 group-hover:text-[#4D7C0F] transition-colors">
                    Temperature-controlled road freight standards: Protecting pharmaceutical and food cargo across GCC.
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-normal line-clamp-2">
                    Maintaining strict -25°C to +25°C thermal stability with dual-sensor IoT telemetry.
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-slate-100 text-xs">
                <span className="text-slate-400 font-medium">4 min read</span>
                <span className="text-[#4D7C0F] font-bold flex items-center gap-1 group-hover:underline">
                  Read Guide <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>

          </div>
        </div>
      </section>


      {/* =========================================================================
          SECTION 5: FINAL CTA SECTION
      ========================================================================= */}
      <section className="py-20 bg-[#0F172A] text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="badge-lime text-xs mb-4">Fast Road Dispatch & Instant Quotes</span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-6">
            Ready to Move Your Cargo <span className="text-[#84CC16]">Across the GCC?</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
            Get transparent rates, verified transit times, and dedicated freight specialists ready to assist your supply chain 24/7.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/quote" className="btn-lime text-sm sm:text-base px-8 py-4 shadow-xl">
              Book Shipment Now
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/tracking" className="btn-outline-white text-sm sm:text-base px-8 py-4">
              Track Your Waybill
            </Link>
            <a
              href={`https://wa.me/${company.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat with Gujjar Transport on WhatsApp"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#25D366] text-white font-bold text-sm hover:bg-[#20bd5a] transition-all shadow-lg"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
              </svg>
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
