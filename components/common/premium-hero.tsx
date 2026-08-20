"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Truck,
  Play,
  Search,
  Thermometer,
  Boxes,
  Globe2,
  CheckCircle2,
} from "lucide-react";

import { company, gccCountries } from "@/lib/constants";

export function PremiumHero() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [roadService, setRoadService] = useState<"ftl" | "ltl" | "reefer">("ftl");
  const [trackNumber, setTrackNumber] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("Oman 🇴🇲");

  useEffect(() => setMounted(true), []);

  const handleQuickTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackNumber.trim()) {
      router.push(`/tracking?waybill=${encodeURIComponent(trackNumber.trim())}`);
    } else {
      router.push("/tracking");
    }
  };

  return (
    <section className="relative overflow-hidden  text-[#0F172A] border-b border-slate-200">
      <div className="absolute inset-0  pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT COLUMN: Clean Corporate Road Freight Hero */}
          <div className={`lg:col-span-7 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#0F172A] tracking-tight leading-[1.15] mb-6">
              Premier Road Freight &{" "}
              <span className="text-[#65A30D] block sm:inline">Gulf Logistics Solutions</span>
            </h1>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl mb-8">
              Gujjar Transport provides reliable full truckload (FTL), temperature-controlled reefer freight, 
              and consolidated LTL road transport across all 6 GCC countries with real-time GPS tracking and swift border customs clearance from Sohar, Oman.
            </p>
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <Link href="/quote" className="btn-lime text-sm sm:text-base px-8 py-4 shadow-lg normal-case cursor-pointer">
                <span>Book Shipment</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              
              <Link
                href="/tracking"
                className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#0F172A] text-white font-bold text-sm sm:text-base hover:bg-[#1E293B] transition-all shadow-md"
              >
                <span>Track Shipment</span>
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#84CC16] text-[#070D1E]">
                  <Play className="h-3 w-3 fill-current ml-0.5" />
                </div>
              </Link>
            </div>

            {/* Client Trust Card */}
            <div className="inline-flex items-center gap-4 p-3.5 pr-6 rounded-2xl bg-white border border-slate-200 ">
              <div className="h-12 w-12 rounded-xl bg-lime-50 border border-lime-200 flex items-center justify-center text-[#4D7C0F] shrink-0">
                <Truck className="h-6 w-6" />
              </div>

              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="flex -space-x-2">
                    <div className="h-6 w-6 rounded-full bg-[#84CC16] text-[#070D1E] flex items-center justify-center text-[10px] font-black ring-2 ring-white">
                      OM
                    </div>
                    <div className="h-6 w-6 rounded-full bg-[#0284C7] text-white flex items-center justify-center text-[10px] font-black ring-2 ring-white">
                      AE
                    </div>
                    <div className="h-6 w-6 rounded-full bg-[#0F172A] text-white flex items-center justify-center text-[10px] font-black ring-2 ring-white">
                      SA
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#0F172A]">10,000+ Satisfied Clients</span>
                </div>
                <p className="text-xs text-slate-500 font-medium">
                  Trusted cross-border fleet operations across the GCC
                </p>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Clean White Interactive Shipping Box */}
          <div className={`lg:col-span-5 transition-all duration-700 delay-200 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            <div className="relative">

              {/* Clean Top Stats Pill */}
              <div className="hidden sm:flex absolute -top-6 right-6 z-20 items-center gap-3 px-4 py-2 rounded-2xl bg-white text-[#0F172A] border border-slate-200 shadow-md animate-float-slow">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-lime-50 text-[#4D7C0F] font-bold">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-[#0F172A] leading-none">18,000+</p>
                  <p className="text-[10px] text-slate-500 font-semibold mt-0.5">
                    GCC Road Deliveries Completed
                  </p>
                </div>
              </div>

              {/* Main Interactive Card */}
              <div className="relative rounded-[2.5rem] bg-white border border-slate-200/90 p-6 sm:p-8">
                
                {/* Clean Professional Header */}
                <div className="mb-6 pt-1">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold mb-2">
                    <Truck className="h-3.5 w-3.5 text-[#4D7C0F]" />
                    <span>Daily GCC Road Corridors</span>
                  </div>
                  <h3 className="text-xl font-extrabold text-[#0F172A] tracking-tight">
                    Quick Booking & Live Tracking
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Direct road freight departures from Sohar, Oman to all Gulf destinations.
                  </p>
                </div>

                {/* Road Service Tabs */}
                <div className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-slate-100 border border-slate-200 mb-6">
                  <button
                    type="button"
                    onClick={() => setRoadService("ftl")}
                    className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                      roadService === "ftl"
                        ? "bg-[#84CC16] text-[#070D1E] shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <Truck className="h-3.5 w-3.5" />
                    FTL (Full Truck)
                  </button>

                  <button
                    type="button"
                    onClick={() => setRoadService("ltl")}
                    className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                      roadService === "ltl"
                        ? "bg-[#84CC16] text-[#070D1E] shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <Boxes className="h-3.5 w-3.5" />
                    LTL (Shared)
                  </button>

                  <button
                    type="button"
                    onClick={() => setRoadService("reefer")}
                    className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                      roadService === "reefer"
                        ? "bg-[#84CC16] text-[#070D1E] shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <Thermometer className="h-3.5 w-3.5" />
                    Reefer Cold
                  </button>
                </div>

                {/* Form */}
                <form onSubmit={handleQuickTrack} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Tracking Number or Waybill
                    </label>
                    <div className="relative">
                      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        value={trackNumber}
                        onChange={(e) => setTrackNumber(e.target.value)}
                        placeholder="e.g. GT-8921-OM"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#84CC16] focus:ring-2 focus:ring-[#84CC16]/20 transition-all font-mono uppercase"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Receiving ID
                      </label>
                      <input
                        type="text"
                        placeholder="Consignment #"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#84CC16]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Destination
                      </label>
                      <select
                        value={selectedCountry}
                        onChange={(e) => setSelectedCountry(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-[#0F172A] focus:outline-none focus:bg-white focus:border-[#84CC16]"
                      >
                        {gccCountries.map((c) => (
                          <option key={c.name} value={`${c.name} ${c.flag}`} className="text-[#0F172A]">
                            {c.name} {c.flag}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-[#84CC16] text-[#070D1E] font-black text-sm hover:bg-[#94E034] transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 mt-2"
                  >
                    <span>Book Shipment & Track</span>
                    <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                  </button>
                </form>

                {/* Bottom Quick Test Tags */}
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-semibold">Active Demo:</span>
                  <div className="flex gap-2">
                    {["GT-8921-OM", "GT-5542-KSA"].map((wb) => (
                      <button
                        key={wb}
                        type="button"
                        onClick={() => setTrackNumber(wb)}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-[#84CC16] hover:text-[#070D1E] text-[11px] font-mono font-bold text-slate-700 transition-all"
                      >
                        {wb}
                      </button>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>

      {/* BOTTOM TICKER */}
      <div className="border-t border-slate-200 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600">
          <div className="flex items-center gap-2 font-bold text-[#4D7C0F]">
            <Globe2 className="h-4 w-4" />
            <span>Active GCC Road Corridors:</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-medium">
            <span className="flex items-center gap-1.5">🇴🇲 Sohar ➔ 🇦🇪 Dubai <strong className="text-[#0F172A]">(4–6h)</strong></span>
            <span className="text-slate-300">•</span>
            <span className="flex items-center gap-1.5">🇴🇲 Sohar ➔ 🇸🇦 Riyadh <strong className="text-[#0F172A]">(14–16h)</strong></span>
            <span className="text-slate-300">•</span>
            <span className="flex items-center gap-1.5">🇦🇪 Dubai ➔ 🇶🇦 Doha <strong className="text-[#0F172A]">(8–10h)</strong></span>
            <span className="text-slate-300">•</span>
            <span className="flex items-center gap-1.5">🇴🇲 Muscat ➔ 🇧🇭 Manama <strong className="text-[#0F172A]">(16–18h)</strong></span>
          </div>
        </div>
      </div>
    </section>
  );
}
