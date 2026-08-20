import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Truck, Snowflake, Shield, Layers, Warehouse, FileText } from "lucide-react";

import { PageHero } from "@/components/common/page-hero";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Explore our GCC road freight solutions: FTL, LTL consolidation, reefer cold chain, low-bed heavy transport, and border customs clearance.",
};

const services = [
  {
    icon: Truck,
    title: "Full Truckload (FTL) Freight",
    description:
      "Dedicated high-capacity trailer transport with direct point-to-point road delivery across Oman, UAE, Saudi Arabia, Qatar, Bahrain, and Kuwait. Sealed cargo, priority border transit, and 24/7 telematics tracking.",
    benefits: ["Dedicated trailer capacity", "Direct sealed cross-border routes", "Full GPS telemetry & alerts", "Express priority transit"],
    tag: "High Capacity",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: Layers,
    title: "Less than Truckload (LTL) Consolidation",
    description:
      "Cost-effective consolidated freight transport for smaller commercial shipments and palletized cargo. Regular scheduled departures from our Sohar hub with transparent per-pallet pricing.",
    benefits: ["Optimized shared cargo rates", "Regular scheduled weekly runs", "Professional pallet handling", "Complete route tracking"],
    tag: "Cost-Efficient",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: Snowflake,
    title: "Temperature-Controlled Reefer Freight",
    description:
      "Modern refrigerated trailers maintaining strict temperature control from -25°C to +25°C with continuous IoT temperature logging. Ideal for food, dairy, fresh produce, and pharmaceutical cargo.",
    benefits: ["Dual-sensor IoT thermal monitoring", "-25°C to +25°C precision range", "Certified food-grade interiors", "Live temperature telemetry alerts"],
    tag: "Cold Chain",
    image: "https://images.unsplash.com/photo-1586528116493-a029325540fa?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: Shield,
    title: "Heavy Equipment & Low-Bed Haulage",
    description:
      "Specialized multi-axle low-bed and flatbed transport for heavy construction machinery, industrial equipment, excavators, and oversized project cargo with complete route clearance permits.",
    benefits: ["Up to 60-ton payload capacity", "Multi-axle hydraulic ramps", "Oversized cargo escort permits", "Professional route clearance survey"],
    tag: "Heavy Cargo",
    image: "https://images.unsplash.com/photo-1580901368919-7738efb0f87e?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: FileText,
    title: "GCC Border Customs Clearance",
    description:
      "End-to-end customs documentation, Bayan portal processing, duty clearance, and bilingual border liaison at major Oman-UAE, UAE-Saudi Arabia (Al Batha), and Qatar border checkpoints.",
    benefits: ["Oman Bayan portal clearance", "Bilingual border coordinators", "Pre-clearance documentation audit", "Minimizes border holding delays"],
    tag: "Fast Clearance",
    image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: Warehouse,
    title: "Sohar Freight Staging & Warehousing",
    description:
      "Secure short-term staging and cross-docking facilities at our Sohar Industrial Area hub, with inventory handling, repalletization, and cross-border dispatch coordination.",
    benefits: ["Secure bonded staging depot", "Cross-docking & repalletization", "Strategic Sohar Port location", "Short & medium-term holding"],
    tag: "Depot Staging",
    image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=800&q=80",
  },
];

export default function ServicesPage() {
  return (
    <div>
      <PageHero
        eyebrow="Our Services"
        title="Comprehensive Road Transport for Every Cargo Requirement"
        description="Our road freight portfolio is built for commercial, industrial, and cross-border movements across the GCC — from dedicated FTL trailers to temperature-controlled reefers and heavy low-bed machinery hauling."
        image="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1000&q=85"
        badgeText="100% Road Transport"
        stats={{ label: "Active Fleet Units", value: "50+ Heavy Trucks" }}
      >
        <Link href="/quote" className="btn-lime text-xs shadow-md">
          Request a Quote
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link href="/fleet" className="btn-dark text-xs shadow-sm">
          View Fleet Lineup
        </Link>
      </PageHero>

      {/* SERVICES 3-COLUMN MODERN EDITORIAL GRID */}
      <section className="bg-white py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="badge-lime text-xs mb-3">Complete Service Catalog</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mb-4">
              Professional Logistics Support with Premium GCC Execution
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
              Each service is tailored to support efficiency, cargo safety, and transparent GPS communication across every Gulf trade corridor.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <article
                key={service.title}
                className="rounded-3xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl hover:border-[#84CC16]/60 transition-all duration-300 group hover:-translate-y-1"
              >
                <div>
                  {/* Top Image Banner with Floating Icon and Badge */}
                  <div className="h-52 relative overflow-hidden bg-slate-100">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{ backgroundImage: `url('${service.image}')` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070D1E]/70 via-transparent to-black/20" />
                    
                    {/* Top Floating Badge */}
                    <div className="absolute top-4 right-4">
                      <span className="inline-block px-3 py-1 rounded-full bg-[#0F172A]/85 backdrop-blur-md text-[#84CC16] text-[11px] font-bold border border-white/15 shadow-md">
                        {service.tag}
                      </span>
                    </div>

                    {/* Bottom Left Floating Icon */}
                    <div className="absolute -bottom-0 left-6 translate-y-1/2">
                      <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-white border border-slate-200/90 text-[#4D7C0F] shadow-lg group-hover:scale-105 group-hover:border-[#84CC16] transition-all">
                        <service.icon className="h-6 w-6" strokeWidth={2} />
                      </div>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 pt-9">
                    <h3 className="text-lg font-bold text-[#0F172A] mb-2 group-hover:text-[#4D7C0F] transition-colors leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 text-xs leading-relaxed mb-5 font-normal">
                      {service.description}
                    </p>
                    
                    {/* Feature Bullets */}
                    <div className="space-y-2 pt-2 border-t border-slate-100">
                      {service.benefits.map((b) => (
                        <div key={b} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#65A30D] shrink-0" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Action Button */}
                <div className="p-6 pt-0">
                  <Link
                    href="/quote"
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#F8FAFC] border border-slate-200 text-xs font-bold text-[#0F172A] group-hover:bg-[#84CC16] group-hover:text-[#070D1E] group-hover:border-[#84CC16] transition-all shadow-sm"
                  >
                    <span>Get Quote for this Service</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-[#0F172A] py-20 text-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="badge-lime text-xs mb-3">Custom Logistics Solutions</span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Need a Tailored Freight Route or Recurring Fleet Contract?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8 max-w-2xl mx-auto font-normal">
            We build custom logistics programs for businesses with dedicated volume commitments, multi-stop drops, or unique cargo handling requirements across the GCC.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/quote" className="btn-lime text-xs sm:text-sm px-8 py-3.5 shadow-lg">
              Request Custom Quote
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/contact" className="btn-outline-white text-xs sm:text-sm px-8 py-3.5">
              Speak to a Logistics Specialist
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
