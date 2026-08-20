import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, CheckCircle2, AlertCircle, FileText } from "lucide-react";

import { PageHero } from "@/components/common/page-hero";

export const metadata: Metadata = {
  title: "GCC Network & Routes",
  description: "Gujjar Transport's complete GCC route network, transit times, border crossings, and customs documentation guide for cross-border freight.",
};

const routes = [
  { from: "Sohar, Oman", to: "Dubai, UAE", time: "4–6 hours", border: "Al Wajajah / Hatta", distance: "~320 km", flag: "🇴🇲→🇦🇪", freq: "Daily" },
  { from: "Sohar, Oman", to: "Abu Dhabi, UAE", time: "5–7 hours", border: "Al Wajajah / Mazyad", distance: "~380 km", flag: "🇴🇲→🇦🇪", freq: "Daily" },
  { from: "Muscat, Oman", to: "Riyadh, KSA", time: "14–18 hours", border: "Buraimi / Al Batha", distance: "~1,100 km", flag: "🇴🇲→🇸🇦", freq: "3x/Week" },
  { from: "Muscat, Oman", to: "Dammam, KSA", time: "12–16 hours", border: "Buraimi / Al Batha", distance: "~950 km", flag: "🇴🇲→🇸🇦", freq: "Weekly" },
  { from: "Dubai, UAE", to: "Doha, Qatar", time: "8–11 hours", border: "Abu Samra Border", distance: "~600 km", flag: "🇦🇪→🇶🇦", freq: "3x/Week" },
  { from: "Dubai, UAE", to: "Manama, Bahrain", time: "7–9 hours", border: "King Fahd Causeway", distance: "~520 km", flag: "🇦🇪→🇧🇭", freq: "Weekly" },
  { from: "Riyadh, KSA", to: "Kuwait City", time: "8–10 hours", border: "Al Nuwaiseeb", distance: "~650 km", flag: "🇸🇦→🇰🇼", freq: "Weekly" },
  { from: "Sohar, Oman", to: "Muscat, Oman", time: "2–3 hours", border: "N/A (Domestic)", distance: "~200 km", flag: "🇴🇲", freq: "Daily" },
];

const borderGuide = [
  {
    name: "Al Wajajah / Hatta",
    countries: "Oman ↔ UAE",
    hours: "24/7",
    avgClearance: "1–3 hours",
    docs: ["Customs Declaration (CD)", "Commercial Invoice", "Packing List", "Certificate of Origin", "Vehicle Registration", "Driver Passport"],
    tips: "Busiest GCC crossing. Pre-submission of customs docs recommended to reduce waiting time.",
  },
  {
    name: "Al Batha / Buraimi",
    countries: "Oman ↔ Saudi Arabia",
    hours: "06:00 – 24:00 AST",
    avgClearance: "2–5 hours",
    docs: ["Customs Declaration", "TIR Carnet (if applicable)", "SABER Certificate (KSA)", "Commercial Invoice", "Packing List", "Health Certificate (food/pharma)"],
    tips: "SABER certification mandatory for regulated goods entering KSA. Ensure Arabic invoice copy.",
  },
  {
    name: "Abu Samra",
    countries: "UAE / KSA ↔ Qatar",
    hours: "24/7",
    avgClearance: "3–6 hours",
    docs: ["Qatar Customs Declaration", "Munafasa ID (Qatar regulated imports)", "Commercial Invoice", "Packing List", "Certificate of Origin", "Insurance Certificate"],
    tips: "Pre-register cargo with Qatar Customs portal 24h in advance. Reefer loads require temperature logs.",
  },
];

const customsDocs = [
  { doc: "Commercial Invoice", desc: "Must include Incoterms, HS codes, and value in USD or local currency. Arabic translation required for KSA.", required: true },
  { doc: "Packing List", desc: "Detailed breakdown of each package: weight, dimensions, quantity, and cargo description.", required: true },
  { doc: "Certificate of Origin", desc: "Issued by Chamber of Commerce. Required for GCC preferential duty treatment.", required: true },
  { doc: "Customs Declaration (CD)", desc: "Submitted electronically through national customs portal. Gujjar Transport prepares this for clients.", required: true },
  { doc: "Vehicle Registration Card", desc: "Copy of truck registration documents at border. Must match driver details.", required: true },
  { doc: "Health Certificate", desc: "Required for food products, pharmaceuticals, and livestock. Issued by Ministry of Agriculture or Health.", required: false },
  { doc: "TIR Carnet", desc: "International transit document for simplified customs transit. Reduces inspection frequency.", required: false },
  { doc: "SABER Certificate (KSA)", desc: "Mandatory for regulated goods entering Saudi Arabia via SALEEM/SABER platform.", required: false },
];

export default function NetworkPage() {
  return (
    <div>
      <PageHero
        eyebrow="GCC Route Corridors"
        title="Connecting 6 Gulf Nations via Seamless Road Corridors"
        description="Our active road transport network spans Oman, UAE, Saudi Arabia, Qatar, Bahrain, and Kuwait with verified transit times, expert border coordinators, and complete customs clearance support."
        image="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1000&q=85"
        badgeText="6 GCC Nations Connected"
        stats={{ label: "Active Regional Corridors", value: "30+ Highway Routes" }}
      >
        <Link href="/quote" className="btn-lime text-xs shadow-md">
          Request a Route Quote
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link href="/tracking" className="btn-dark text-xs shadow-sm">
          Track a Shipment
        </Link>
      </PageHero>

      {/* ROUTE TABLE */}
      <section className="bg-white py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <span className="badge-lime text-xs mb-3">Transit Time Table</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mb-4">
              Active GCC Freight Routes and Estimated Transit Times
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
              All transit estimates include scheduled highway driving and standard border clearance under normal operating conditions.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {routes.map((route) => (
              <div
                key={`${route.from}-${route.to}`}
                className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 hover:border-[#84CC16] hover:bg-white transition-all duration-200 shadow-sm"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-2xl">{route.flag}</span>
                  <div className="flex gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-100 border border-lime-300 text-xs font-bold text-[#4D7C0F]">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{route.time}</span>
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#0F172A] text-white text-[10px] font-bold">
                      {route.freq}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="min-w-[90px]">
                    <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">From</p>
                    <p className="text-sm sm:text-base font-bold text-[#0F172A]">{route.from}</p>
                  </div>

                  <div className="flex-1 flex flex-col items-center px-2">
                    <div className="w-full h-px bg-slate-200 mb-1" />
                    <p className="text-[11px] text-[#4D7C0F] font-bold font-mono">{route.distance}</p>
                  </div>

                  <div className="min-w-[90px] text-right">
                    <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">To</p>
                    <p className="text-sm sm:text-base font-bold text-[#0F172A]">{route.to}</p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200 text-xs text-slate-500 font-medium">
                  🛂 Border Crossing: <span className="text-slate-700 font-semibold">{route.border}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BORDER GUIDE */}
      <section className="bg-[#F8FAFC] py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <span className="badge-lime text-xs mb-3">Border Crossing Guide</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mb-4">
              Key Border Crossings: Hours, Clearance, and Protocols
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
              Essential guidance for cross-border transit times, required documentation, and clearance tips.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {borderGuide.map((border) => (
              <div
                key={border.name}
                className="rounded-3xl border border-slate-200 bg-white p-7 flex flex-col justify-between shadow-sm hover:shadow-lg hover:border-[#84CC16]/60 transition-all"
              >
                <div>
                  <div className="mb-5">
                    <h3 className="text-lg font-bold text-[#0F172A] mb-1">{border.name}</h3>
                    <p className="text-xs font-bold text-[#4D7C0F]">{border.countries}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-5">
                    <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-3 text-center">
                      <p className="text-[10px] text-slate-400 font-bold mb-0.5">HOURS</p>
                      <p className="text-xs sm:text-sm font-extrabold text-[#0F172A]">{border.hours}</p>
                    </div>
                    <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-3 text-center">
                      <p className="text-[10px] text-slate-400 font-bold mb-0.5">AVG CLEARANCE</p>
                      <p className="text-xs sm:text-sm font-extrabold text-[#0F172A]">{border.avgClearance}</p>
                    </div>
                  </div>

                  <div className="mb-5">
                    <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mb-2">Required Documents</p>
                    <ul className="space-y-1.5">
                      {border.docs.map((d) => (
                        <li key={d} className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                          <FileText className="h-3.5 w-3.5 text-[#65A30D] shrink-0" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="rounded-2xl border border-lime-200 bg-lime-50/70 p-3.5 text-xs text-slate-700 leading-relaxed">
                  <span className="font-bold text-[#4D7C0F] block mb-0.5">💡 Pro Tip</span>
                  {border.tips}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOMS DOCUMENTATION */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <span className="badge-lime text-xs mb-3">Customs Documentation</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mb-4">
              Complete GCC Cross-Border Documentation Guide
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
              We prepare and verify all clearance documentation on behalf of our clients to ensure rapid border processing.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {customsDocs.map((doc) => (
              <div
                key={doc.doc}
                className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 flex gap-4 hover:border-[#84CC16] hover:bg-white shadow-sm transition-all"
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                    doc.required
                      ? "bg-lime-50 border border-lime-200 text-[#4D7C0F]"
                      : "bg-slate-100 border border-slate-200 text-slate-400"
                  }`}
                >
                  {doc.required ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : (
                    <AlertCircle className="h-5 w-5" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <h3 className="text-sm sm:text-base font-bold text-[#0F172A]">{doc.doc}</h3>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                        doc.required
                          ? "bg-lime-100 text-[#4D7C0F] border border-lime-300"
                          : "bg-slate-100 text-slate-600 border border-slate-200"
                      }`}
                    >
                      {doc.required ? "Required" : "Conditional"}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">{doc.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
