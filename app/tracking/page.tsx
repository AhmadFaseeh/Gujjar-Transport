"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, useEffect, Suspense } from "react";
import {
  Search,
  Package,
  MapPin,
  CheckCircle,
  Clock,
  Truck,
  ArrowRight,
  Phone,
  AlertTriangle,
  ShieldCheck,
} from "lucide-react";

import { PageHero } from "@/components/common/page-hero";
import { company } from "@/lib/constants";

type TrackingStatus = "in_transit" | "customs" | "out_for_delivery" | "delivered";

type TrackingCheckpoint = {
  time: string;
  location: string;
  status: string;
  completed: boolean;
};

type TrackingEntry = {
  waybill: string;
  status: TrackingStatus;
  origin: string;
  destination: string;
  vehicle: string;
  driver: string;
  eta: string;
  weight: string;
  cargo: string;
  border: string;
  customer: string;
  checkpoints: TrackingCheckpoint[];
};

const sampleTrackings: Record<string, TrackingEntry> = {
  "GT-8921-OM": {
    waybill: "GT-8921-OM",
    status: "in_transit",
    origin: "Sohar Industrial Area, Oman",
    destination: "Al Quoz Industrial, Dubai, UAE",
    vehicle: "40ft Curtain-side Trailer",
    driver: "Muhammad Yousuf",
    eta: "Today, 18:00 GST",
    weight: "12.5 Tons",
    cargo: "General Manufacturing Cargo",
    border: "Al Wajajah – Hatta Border",
    customer: "Al Rashid Trading Co.",
    checkpoints: [
      { time: "07:30 AM", location: "Sohar Depot", status: "Shipment picked up & documents verified", completed: true },
      { time: "10:15 AM", location: "Sohar – Muscat Highway", status: "In transit on national route", completed: true },
      { time: "12:45 PM", location: "Al Wajajah Border, Oman Side", status: "Customs declaration submitted", completed: true },
      { time: "14:20 PM", location: "Hatta Border, UAE Side", status: "Cleared ✅ — Entry confirmed", completed: true },
      { time: "18:00 PM", location: "Al Quoz Industrial, Dubai", status: "Estimated arrival — Out for delivery", completed: false },
    ],
  },
  "GT-5542-KSA": {
    waybill: "GT-5542-KSA",
    status: "out_for_delivery",
    origin: "Muscat, Oman",
    destination: "Riyadh Industrial City 2, KSA",
    vehicle: "10 Ton Curtain-side Truck",
    driver: "Siddiq Al-Harbi",
    eta: "Delivered Today at 09:30 AM",
    weight: "7.2 Tons",
    cargo: "Industrial Machinery Parts",
    border: "Al Batha – Buraimi Crossing",
    customer: "Apex Machinery Saudi",
    checkpoints: [
      { time: "Day 1 – 06:00 AM", location: "Muscat Dispatch Hub", status: "Loaded and cleared for departure", completed: true },
      { time: "Day 1 – 09:30 AM", location: "Buraimi, Oman Border", status: "Exit clearance obtained", completed: true },
      { time: "Day 1 – 11:00 AM", location: "Al Batha, KSA Border", status: "Customs cleared — Saudi entry confirmed", completed: true },
      { time: "Day 2 – 04:00 AM", location: "Riyadh Ring Road", status: "Approached delivery zone", completed: true },
      { time: "Day 2 – 09:30 AM", location: "Riyadh Industrial City 2", status: "Delivered — Consignee signed ✅", completed: true },
    ],
  },
  "GT-3190-QAT": {
    waybill: "GT-3190-QAT",
    status: "customs",
    origin: "Dubai, UAE",
    destination: "Doha Industrial Area, Qatar",
    vehicle: "Refrigerated Trailer (Reefer)",
    driver: "Fahad Al-Qahtani",
    eta: "Tomorrow, 10:00 AM AST",
    weight: "9.8 Tons (Cold Chain)",
    cargo: "Pharmaceutical Products (2–8°C)",
    border: "Abu Samra Border Crossing",
    customer: "Doha Pharma Distribution",
    checkpoints: [
      { time: "Yesterday 20:00 PM", location: "Dubai Reefer Hub", status: "Temperature-controlled loading complete (4°C)", completed: true },
      { time: "Yesterday 23:00 PM", location: "Dubai–Abu Dhabi Highway", status: "In transit — Temperature stable at 4°C", completed: true },
      { time: "Today 06:00 AM", location: "Qatar Border – Abu Samra", status: "Customs review in progress — Pharmaceutical clearance", completed: false },
      { time: "Tomorrow 10:00 AM", location: "Doha Industrial Area", status: "Estimated delivery", completed: false },
    ],
  },
  "GT-1044-OM": {
    waybill: "GT-1044-OM",
    status: "delivered",
    origin: "Sohar Industrial, Oman",
    destination: "Muscat Airport Cargo, Oman",
    vehicle: "7 Ton Covered Truck",
    driver: "Nasir Al-Balushi",
    eta: "Delivered — 3 hours ago",
    weight: "4.3 Tons",
    cargo: "Export Electronics Cargo",
    border: "N/A (Domestic Route)",
    customer: "Muscat Electronics Export Co.",
    checkpoints: [
      { time: "08:00 AM", location: "Sohar Factory Gate", status: "Cargo inspected and loaded", completed: true },
      { time: "10:45 AM", location: "Sohar–Muscat Expressway", status: "Cruising at highway speed", completed: true },
      { time: "13:00 PM", location: "Muscat City Outskirts", status: "Approaching delivery zone", completed: true },
      { time: "14:30 PM", location: "Muscat Airport Cargo Terminal", status: "Delivered ✅ — Consignee: Muscat Electronics", completed: true },
    ],
  },
};

const statusConfig: Record<TrackingStatus, { label: string; color: string; bg: string; icon: typeof Clock }> = {
  in_transit: { label: "In Transit", color: "text-blue-500", bg: "bg-blue-500/10 border-blue-500/30", icon: Truck },
  customs: { label: "At Border Customs", color: "text-amber-500", bg: "bg-amber-500/10 border-amber-500/30", icon: AlertTriangle },
  out_for_delivery: { label: "Out for Delivery", color: "text-lime-500", bg: "bg-lime-500/10 border-lime-500/30", icon: Package },
  delivered: { label: "Delivered ✅", color: "text-emerald-500", bg: "bg-emerald-500/10 border-emerald-500/30", icon: CheckCircle },
};

function TrackingContent() {
  const searchParams = useSearchParams();
  const [input, setInput] = useState(searchParams.get("waybill") || "");
  const [result, setResult] = useState<TrackingEntry | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const q = searchParams.get("waybill");
    if (q && sampleTrackings[q.toUpperCase()]) {
      setInput(q.toUpperCase());
      setResult(sampleTrackings[q.toUpperCase()]);
    }
  }, [searchParams]);

  const handleTrack = () => {
    const key = input.trim().toUpperCase();
    if (!key) return;
    setLoading(true);
    setError("");
    setResult(null);

    setTimeout(() => {
      if (sampleTrackings[key]) {
        setResult(sampleTrackings[key]);
      } else {
        setError(`Waybill "${key}" not found in current active dispatch. Please verify or contact our desk.`);
      }
      setLoading(false);
    }, 700);
  };

  return (
    <div>
      <PageHero
        eyebrow="Live Freight Telematics"
        title="Real-Time Waybill Tracking & Route Telemetry"
        description="Enter your Gujjar Transport waybill number to access real-time GPS tracking, border clearance milestones, assigned driver details, and confirmed estimated delivery time."
        image="https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?auto=format&fit=crop&w=1000&q=85"
        badgeText="Continuous GPS Tracking"
        stats={{ label: "Telemetry Accuracy", value: "Live Satellite GPS" }}
      >
        <Link href="/quote" className="btn-lime text-xs shadow-md">
          Book New Shipment
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </PageHero>

      {/* TRACKING INPUT SECTION */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="rounded-[2.25rem] border border-slate-200 bg-white p-8 sm:p-10 shadow-xl">
            <span className="text-xs font-black uppercase tracking-widest text-[#0284C7] block mb-2">
              TRACK YOUR CARGO
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-[#0F172A] uppercase mb-6">
              ENTER YOUR SHIPMENT REFERENCE / WAYBILL
            </h2>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleTrack()}
                  className="w-full bg-[#F1F5F9] border border-slate-300 rounded-2xl pl-12 pr-4 py-4 text-base text-[#0F172A] placeholder:text-slate-400 font-mono focus:outline-none focus:border-[#84CC16] focus:bg-white focus:ring-2 focus:ring-[#84CC16]/20 transition-all uppercase"
                  placeholder="e.g. GT-8921-OM"
                />
              </div>
              <button
                type="button"
                onClick={handleTrack}
                disabled={!input.trim() || loading}
                className="btn-lime px-8 py-4 text-xs font-black uppercase tracking-wider shrink-0 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <div className="h-5 w-5 rounded-full border-2 border-[#070D1E] border-t-transparent animate-spin" />
                ) : (
                  <>
                    <Search className="h-4 w-4 stroke-[2.5]" />
                    <span>TRACK NOW</span>
                  </>
                )}
              </button>
            </div>

            {/* Quick Test Chips */}
            <div className="mt-6 pt-6 border-t border-slate-100">
              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-3">
                Try a demo active waybill:
              </p>
              <div className="flex flex-wrap gap-2">
                {Object.keys(sampleTrackings).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setInput(key);
                      setResult(sampleTrackings[key]);
                      setError("");
                    }}
                    className="px-3.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-[#84CC16] hover:text-[#070D1E] hover:border-[#84CC16] text-xs font-mono font-bold text-[#0F172A] transition-all"
                  >
                    {key}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ERROR ALERT */}
          {error && (
            <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-6 flex items-start gap-4">
              <AlertTriangle className="h-6 w-6 text-red-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-red-800 text-sm">{error}</h4>
                <p className="text-xs text-red-600 mt-1">
                  Need assistance? Contact our 24/7 dispatch desk directly.
                </p>
                <a
                  href={`tel:${company.phone}`}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-black text-red-800 uppercase tracking-wider hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call Support: {company.phone}
                </a>
              </div>
            </div>
          )}

          {/* RESULT DASHBOARD */}
          {result && (
            <div className="mt-10 space-y-6">
              
              {/* Status Header Banner */}
              {(() => {
                const cfg = statusConfig[result.status];
                const StatusIcon = cfg.icon;
                return (
                  <div className={`rounded-3xl border p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${cfg.bg} bg-[#0F172A] text-white shadow-xl`}>
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#84CC16]">
                        <StatusIcon className="h-7 w-7" />
                      </div>
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                          SHIPMENT STATUS
                        </span>
                        <h3 className="text-2xl font-black text-white">{cfg.label}</h3>
                      </div>
                    </div>

                    <div className="text-left sm:text-right border-t sm:border-t-0 border-white/10 pt-3 sm:pt-0 w-full sm:w-auto">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                        ESTIMATED ARRIVAL (ETA)
                      </span>
                      <p className="text-lg font-black text-[#84CC16] font-mono">{result.eta}</p>
                    </div>
                  </div>
                );
              })()}

              {/* Detail Grid */}
              <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-1">
                    WAYBILL NUMBER
                  </span>
                  <p className="text-lg font-black text-[#0F172A] font-mono">{result.waybill}</p>
                </div>

                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-1">
                    CLIENT / CONSIGNOR
                  </span>
                  <p className="text-sm font-bold text-[#0F172A]">{result.customer}</p>
                </div>

                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-1">
                    ASSIGNED VEHICLE
                  </span>
                  <p className="text-sm font-bold text-[#0F172A]">{result.vehicle}</p>
                </div>

                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-1">
                    DRIVER IN CHARGE
                  </span>
                  <p className="text-sm font-bold text-[#0F172A]">{result.driver}</p>
                </div>

                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-1">
                    CARGO TYPE & WEIGHT
                  </span>
                  <p className="text-sm font-bold text-[#0F172A]">{result.cargo} ({result.weight})</p>
                </div>

                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-1">
                    BORDER CORRIDOR
                  </span>
                  <p className="text-sm font-bold text-[#0284C7]">{result.border}</p>
                </div>

                <div className="sm:col-span-2 lg:col-span-3 pt-4 border-t border-slate-100 grid sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <MapPin className="h-5 w-5 text-slate-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">ORIGIN</span>
                      <p className="text-sm font-bold text-[#0F172A]">{result.origin}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <MapPin className="h-5 w-5 text-[#84CC16] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">DESTINATION</span>
                      <p className="text-sm font-bold text-[#0F172A]">{result.destination}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* GPS Checkpoint History */}
              <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
                <span className="text-xs font-black uppercase tracking-widest text-[#0284C7] block mb-2">
                  TELEMETRY LOG
                </span>
                <h3 className="text-lg font-black uppercase text-[#0F172A] mb-8">
                  GPS CHECKPOINT & BORDER CLEARANCE TIMELINE
                </h3>

                <div className="space-y-0">
                  {result.checkpoints.map((cp, idx) => (
                    <div key={idx} className="tracking-step">
                      <div
                        className={`tracking-dot flex items-center justify-center ${
                          cp.completed
                            ? "border-[#84CC16] bg-[#84CC16] text-[#070D1E]"
                            : "border-slate-300 bg-white"
                        }`}
                      >
                        {cp.completed && <CheckCircle className="h-3 w-3 stroke-[3]" />}
                      </div>

                      <div className="pb-8">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-mono font-bold text-[#0284C7] bg-sky-50 px-2.5 py-0.5 rounded-md border border-sky-200">
                            {cp.time}
                          </span>
                          <span className="text-xs font-bold text-slate-700">
                            {cp.location}
                          </span>
                        </div>
                        <p className={`text-sm mt-1.5 font-medium ${cp.completed ? "text-[#0F172A]" : "text-slate-400"}`}>
                          {cp.status}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Band */}
              <div className="rounded-2xl bg-[#0F172A] p-6 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-black uppercase">Need Immediate Dispatch Updates?</h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Our team can provide live coordinates and driver check-ins.
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <a
                    href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(`Hi Gujjar Transport, I need an update on waybill ${result.waybill}`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-lime text-xs"
                  >
                    <span>💬</span>
                    WHATSAPP DESK
                  </a>
                </div>
              </div>

            </div>
          )}

        </div>
      </section>
    </div>
  );
}

export default function TrackingPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-slate-500">Loading tracking portal...</div>}>
      <TrackingContent />
    </Suspense>
  );
}
