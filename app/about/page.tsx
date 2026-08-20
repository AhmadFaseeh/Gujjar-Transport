import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Globe, Shield, Truck, Award, Users } from "lucide-react";

import { PageHero } from "@/components/common/page-hero";
import { company } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Gujjar Transport – a premium Gulf logistics company founded in 2014, serving 6 GCC countries from Sohar, Oman.",
};

const values = [
  { icon: Shield, title: "Reliability & Punctuality", description: "Every commitment we make, we honor. Freight schedules are planned, tracked, and executed with zero compromise on transit time." },
  { icon: Globe, title: "100% Transparency", description: "Clear communication at every step — from initial quote to border clearance and delivery confirmation. No hidden surcharges." },
  { icon: Users, title: "Customer-Centric Partnerships", description: "We build long-term regional partnerships, not one-off transactions. Your supply chain continuity is our top priority." },
  { icon: Award, title: "Operational Excellence", description: "Modern heavy fleet, vetted long-haul drivers, IoT digital telematics, and cross-border customs specialists working seamlessly." },
];

const timeline = [
  {
    year: "2014",
    title: "Company Founded in Sohar, Oman",
    description: "Gujjar Transport was established to deliver premium road freight services across Oman, starting with heavy industrial corridors.",
    badge: "Foundation",
  },
  {
    year: "2016",
    title: "First UAE Cross-Border Expansion",
    description: "Extended operations to Dubai, Abu Dhabi, and Jebel Ali, establishing the first cross-border corridor via Al Wajajah checkpoint.",
    badge: "Expansion",
  },
  {
    year: "2018",
    title: "Fleet Scale-Up to Heavy Transport",
    description: "Scaled operations to include multi-axle low-bed and heavy flatbed trailers to support industrial equipment and project machinery.",
    badge: "Fleet Growth",
  },
  {
    year: "2020",
    title: "Saudi Arabia & Qatar Routes Launched",
    description: "Expanded GCC coverage to Riyadh, Dammam, and Doha corridors, adding major KSA industrial zones to our daily dispatch schedule.",
    badge: "Regional Corridors",
  },
  {
    year: "2022",
    title: "Full 6 GCC Coverage Achieved",
    description: "Extended seamless service capabilities to all 6 GCC countries: Oman, UAE, Saudi Arabia, Qatar, Bahrain, and Kuwait.",
    badge: "Milestone",
  },
  {
    year: "2025",
    title: "IoT Fleet Telematics & Cold Chain Expansion",
    description: "Continued investment in GPS telematics, automated client booking portal, and modern multi-temperature refrigerated reefer units.",
    badge: "Innovation",
  },
];

const infrastructure = [
  { label: "Modern Fleet Vehicles", value: "50+" },
  { label: "Active GCC Route Corridors", value: "30+" },
  { label: "Border Customs Checkpoints", value: "8" },
  { label: "Operations & Driver Personnel", value: "100+" },
  { label: "Monthly Tonnage Capacity", value: "2,000+" },
  { label: "Client Retention Rate", value: "94%" },
];

export default function AboutPage() {
  return (
    <div>
      <PageHero
        eyebrow="About Gujjar Transport"
        title="Reliable Road Freight with Deep GCC Regional Expertise"
        description={`${company.name} is a trusted land transport partner serving businesses across all 6 GCC nations with modern heavy fleet operations, experienced drivers, and continuous tracking — operating from Sohar, Oman since ${company.founded}.`}
        image="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=85"
        badgeText="Sohar Logistics Hub"
        stats={{ label: "Regional Track Record", value: "12+ Years Operating" }}
      >
        <Link href="/contact" className="btn-lime text-xs shadow-md">
          Contact Our Team
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link href="/fleet" className="btn-dark text-xs shadow-sm">
          View Our Fleet
        </Link>
      </PageHero>

      {/* ===== COMPANY INTRO ===== */}
      <section className="bg-white py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-12 lg:grid-cols-12 items-center">
          
          {/* Stats Panel (Left Column) */}
          <div className="lg:col-span-5">
            <div className="rounded-[2.25rem] bg-[#0F172A] border border-slate-800 p-8 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#84CC16]/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="relative z-10">
                <span className="badge-lime text-[10px] mb-4">Operational Scale</span>
                <h3 className="text-xl font-bold text-white mb-6">
                  Company Infrastructure & Capacity
                </h3>
                
                <div className="grid grid-cols-2 gap-3.5">
                  {infrastructure.map((item) => (
                    <div
                      key={item.label}
                      className="border border-white/10 bg-white/5 backdrop-blur-sm rounded-2xl p-4 transition-colors hover:border-[#84CC16]/40"
                    >
                      <p className="text-2xl sm:text-3xl font-black text-[#84CC16] tracking-tight">{item.value}</p>
                      <p className="text-[11px] text-slate-300 font-medium mt-1 leading-snug">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Text Content (Right Column) */}
          <div className="lg:col-span-7">
            <span className="badge-lime text-xs mb-3.5">Company Introduction</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mb-5 leading-tight">
              A professional logistics partner rooted in dependable service and GCC performance.
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6 font-normal">
              Gujjar Transport combines over a decade of practical GCC highway experience with modern fleet management. Our team is dedicated to making every regional shipment prompt, secure, and transparently tracked from loading bay to destination consignee.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-2 w-2 rounded-full bg-[#84CC16]" />
                  <p className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">Our Mission</p>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                  To deliver dependable, cost-efficient road logistics solutions that accelerate supply chains and empower commerce across the GCC.
                </p>
              </div>
              
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-2 w-2 rounded-full bg-[#84CC16]" />
                  <p className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">Our Vision</p>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                  To remain the premier trusted road transport partner for cross-border freight, heavy haulage, and cold chain distribution in the Gulf.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link href="/quote" className="btn-lime text-xs shadow-md">
                Get a Quote Today
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/network" className="btn-dark text-xs shadow-sm">
                Explore GCC Network
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ===== VALUES ===== */}
      <section className="bg-[#F8FAFC] py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="badge-lime text-xs mb-3">Core Principles</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mb-4">
              Built Around Service, Integrity, and Regional Reliability
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
              Our core values guide every driver dispatch, border customs crossing, and client interaction.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-3xl bg-white border border-slate-200/90 p-7 sm:p-8 flex gap-5 shadow-sm hover:shadow-lg hover:border-[#84CC16]/50 transition-all group"
              >
                <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-lime-50 border border-lime-200 text-[#4D7C0F] group-hover:scale-105 transition-transform">
                  <v.icon className="h-6 w-6" strokeWidth={2} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#0F172A] mb-2 group-hover:text-[#4D7C0F] transition-colors">
                    {v.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {v.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TIMELINE ===== */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="badge-lime text-xs mb-3">Our History</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mb-4">
              A Steady Growth Story in Regional Logistics
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
              From our initial Sohar industrial base to full 6 GCC nation coverage in just over a decade.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {timeline.map((item, index) => {
              const isLast = index === timeline.length - 1;
              return (
                <div
                  key={item.year}
                  className={`rounded-3xl p-7 border transition-all duration-300 hover:-translate-y-1 ${
                    isLast
                      ? "bg-[#0F172A] border-slate-800 text-white shadow-xl"
                      : "bg-[#F8FAFC] border-slate-200 hover:border-[#84CC16] hover:bg-white text-[#0F172A] shadow-sm"
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <p
                      className={`text-3xl font-black ${
                        isLast ? "text-[#84CC16]" : "text-[#4D7C0F]"
                      }`}
                    >
                      {item.year}
                    </p>
                    <span
                      className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                        isLast
                          ? "bg-white/10 text-white border border-white/20"
                          : "bg-lime-50 text-[#4D7C0F] border border-lime-200"
                      }`}
                    >
                      {item.badge}
                    </span>
                  </div>
                  <h3
                    className={`text-base font-bold mb-2 leading-snug ${
                      isLast ? "text-white" : "text-[#0F172A]"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`text-xs leading-relaxed font-normal ${
                      isLast ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
