"use client";

import type { Metadata } from "next";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Calculator, MapPin, Package, Truck, MessageCircle, CheckCircle, Info, ShieldCheck } from "lucide-react";

import { PageHero } from "@/components/common/page-hero";
import { company } from "@/lib/constants";

const originCities = ["Sohar, Oman", "Muscat, Oman", "Dubai, UAE", "Abu Dhabi, UAE", "Sharjah, UAE"];
const destCities = ["Dubai, UAE", "Abu Dhabi, UAE", "Riyadh, KSA", "Dammam, KSA", "Doha, Qatar", "Manama, Bahrain", "Kuwait City, Kuwait", "Muscat, Oman", "Sohar, Oman"];
const cargoTypes = ["General Cargo", "Reefer / Cold Chain", "Heavy Machinery", "Fragile / High-Value", "Hazardous (ADR)", "Express Cargo"];
const vehicleTypes = [
  { label: "Pickup (1–2T)", baseRate: 80 },
  { label: "1 Ton Truck", baseRate: 100 },
  { label: "3 Ton Truck", baseRate: 140 },
  { label: "7 Ton Truck", baseRate: 200 },
  { label: "10 Ton Truck", baseRate: 260 },
  { label: "40ft Trailer", baseRate: 380 },
  { label: "Low Bed Trailer", baseRate: 500 },
  { label: "Reefer Trailer", baseRate: 450 },
];

const distanceTable: Record<string, Record<string, number>> = {
  "Sohar, Oman": { "Dubai, UAE": 310, "Abu Dhabi, UAE": 380, "Riyadh, KSA": 1100, "Dammam, KSA": 950, "Doha, Qatar": 1400, "Manama, Bahrain": 1200, "Kuwait City, Kuwait": 1700, "Muscat, Oman": 200, "Sohar, Oman": 0 },
  "Muscat, Oman": { "Dubai, UAE": 430, "Abu Dhabi, UAE": 480, "Riyadh, KSA": 1200, "Dammam, KSA": 1050, "Doha, Qatar": 1500, "Manama, Bahrain": 1350, "Kuwait City, Kuwait": 1850, "Muscat, Oman": 0, "Sohar, Oman": 200 },
  "Dubai, UAE": { "Abu Dhabi, UAE": 130, "Riyadh, KSA": 950, "Dammam, KSA": 900, "Doha, Qatar": 600, "Manama, Bahrain": 520, "Kuwait City, Kuwait": 1100, "Muscat, Oman": 430, "Sohar, Oman": 310, "Dubai, UAE": 0 },
  "Abu Dhabi, UAE": { "Dubai, UAE": 130, "Riyadh, KSA": 820, "Dammam, KSA": 770, "Doha, Qatar": 650, "Manama, Bahrain": 600, "Kuwait City, Kuwait": 1200, "Muscat, Oman": 480, "Sohar, Oman": 380, "Abu Dhabi, UAE": 0 },
  "Sharjah, UAE": { "Dubai, UAE": 30, "Abu Dhabi, UAE": 160, "Riyadh, KSA": 960, "Dammam, KSA": 910, "Doha, Qatar": 610, "Manama, Bahrain": 530, "Kuwait City, Kuwait": 1110, "Muscat, Oman": 440, "Sohar, Oman": 320, "Sharjah, UAE": 0 },
};

const cargoMultipliers: Record<string, number> = {
  "General Cargo": 1.0,
  "Reefer / Cold Chain": 1.45,
  "Heavy Machinery": 1.3,
  "Fragile / High-Value": 1.25,
  "Hazardous (ADR)": 1.5,
  "Express Cargo": 1.6,
};

function calcEstimate(origin: string, dest: string, vehicle: string, weight: number, cargo: string) {
  const dist = distanceTable[origin]?.[dest] ?? 800;
  const veh = vehicleTypes.find((v) => v.label === vehicle);
  const baseRate = veh?.baseRate ?? 200;
  const cargoMult = cargoMultipliers[cargo] ?? 1.0;
  const raw = (baseRate + (dist * 0.18) + (weight * 8)) * cargoMult;
  const low = Math.round(raw * 0.9 / 10) * 10;
  const high = Math.round(raw * 1.1 / 10) * 10;
  return { low, high, dist };
}

export default function QuotePage() {
  const [step, setStep] = useState(1);
  const [origin, setOrigin] = useState("");
  const [dest, setDest] = useState("");
  const [cargo, setCargo] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [weight, setWeight] = useState("");
  const [value, setValue] = useState("");
  const [name, setName] = useState("");
  const [company2, setCompany2] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [estimate, setEstimate] = useState<{ low: number; high: number; dist: number } | null>(null);

  const canProceedStep1 = origin && dest && origin !== dest;
  const canProceedStep2 = cargo && vehicle && weight;
  const canProceedStep3 = name && phone;

  const handleCalculate = () => {
    const result = calcEstimate(origin, dest, vehicle, Number(weight), cargo);
    setEstimate(result);
    setStep(4);
  };

  const buildWhatsappMessage = () => {
    return encodeURIComponent(
      `Hello Gujjar Transport! I'd like to request a freight booking quote:\n\n` +
      `📦 Route: ${origin} → ${dest}\n` +
      `🚛 Vehicle: ${vehicle}\n` +
      `📋 Cargo: ${cargo}\n` +
      `⚖️ Weight: ${weight} Tons\n` +
      (value ? `💰 Cargo Value: USD ${value}\n` : "") +
      `👤 Name: ${name}\n` +
      (company2 ? `🏢 Company: ${company2}\n` : "") +
      `📱 Phone: ${phone}\n` +
      (email ? `📧 Email: ${email}\n` : "") +
      (estimate ? `\n💵 Estimated Range: OMR ${estimate.low}–${estimate.high}` : "") +
      `\n\nPlease confirm truck availability and earliest dispatch. Thank you!`
    );
  };

  return (
    <div>
      <PageHero
        eyebrow="Instant Freight Calculator"
        title="Get a Transparent GCC Road Shipping Estimate"
        description="Select your route, vehicle type, and cargo specifications to generate a live rate estimate, then submit directly to our 24/7 dispatch desk for fast 30-minute confirmation."
        image="https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&w=1000&q=85"
        badgeText="Instant Online Estimate"
        stats={{ label: "Average Dispatch Response", value: "< 30 Minutes" }}
      >
        <Link href="/contact" className="btn-dark text-xs shadow-sm">
          Speak With Our Team
        </Link>
      </PageHero>

      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          
          {/* Step Indicator */}
          <div className="flex items-center justify-center gap-0 mb-10">
            {["Route", "Cargo", "Contact", "Estimate"].map((label, i) => {
              const sNum = i + 1;
              const isDone = step > sNum;
              const isActive = step === sNum;
              return (
                <div key={label} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div className={`h-10 w-10 rounded-full flex items-center justify-center text-sm font-black border-2 transition-all ${
                      isDone ? "bg-[#84CC16] border-[#84CC16] text-[#070D1E]" :
                      isActive ? "bg-[#0F172A] border-[#84CC16] text-[#84CC16]" :
                      "bg-white border-slate-200 text-slate-400"
                    }`}>
                      {isDone ? <CheckCircle className="h-5 w-5 stroke-[3]" /> : sNum}
                    </div>
                    <p className={`text-xs font-bold mt-1.5 uppercase tracking-wider ${isActive ? "text-[#0F172A]" : "text-slate-400"}`}>{label}</p>
                  </div>
                  {i < 3 && <div className={`w-14 sm:w-20 h-0.5 mb-5 mx-1.5 ${step > sNum ? "bg-[#84CC16]" : "bg-slate-200"}`} />}
                </div>
              );
            })}
          </div>

          <div className="rounded-[2.25rem] border border-slate-200 bg-white p-8 sm:p-10 shadow-xl">
            
            {/* STEP 1: Route */}
            {step === 1 && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-[#0284C7]">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-[#0F172A] uppercase">Select Your Route</h2>
                    <p className="text-xs text-slate-500">Pick origin and destination GCC hubs</p>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-2">Origin City</label>
                  <select value={origin} onChange={(e) => setOrigin(e.target.value)} className="form-input">
                    <option value="">— Select origin —</option>
                    {originCities.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-2">Destination City</label>
                  <select value={dest} onChange={(e) => setDest(e.target.value)} className="form-input">
                    <option value="">— Select destination —</option>
                    {destCities.filter((c) => c !== origin).map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>

                {origin && dest && origin === dest && (
                  <p className="text-xs text-red-500 font-bold">Origin and destination must be different.</p>
                )}

                <button
                  type="button"
                  disabled={!canProceedStep1}
                  onClick={() => setStep(2)}
                  className="btn-lime w-full justify-center disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Continue to Cargo Details
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* STEP 2: Cargo */}
            {step === 2 && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lime-50 text-[#84CC16]">
                    <Package className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-[#0F172A] uppercase">Cargo & Vehicle Specs</h2>
                    <p className="text-xs text-slate-500">
                      Route: <strong className="text-[#0F172A]">{origin}</strong> → <strong className="text-[#0F172A]">{dest}</strong>
                    </p>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-2">Cargo Classification</label>
                  <select value={cargo} onChange={(e) => setCargo(e.target.value)} className="form-input">
                    <option value="">— Select cargo type —</option>
                    {cargoTypes.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-2">Vehicle Configuration</label>
                  <select value={vehicle} onChange={(e) => setVehicle(e.target.value)} className="form-input">
                    <option value="">— Select vehicle —</option>
                    {vehicleTypes.map((v) => <option key={v.label}>{v.label}</option>)}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-2">Weight (Tons)</label>
                    <input type="number" min="0.1" step="0.1" value={weight} onChange={(e) => setWeight(e.target.value)} className="form-input" placeholder="e.g. 5" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-2">Cargo Value ($ USD) <span className="text-slate-400 font-normal">(opt)</span></label>
                    <input type="number" min="0" value={value} onChange={(e) => setValue(e.target.value)} className="form-input" placeholder="e.g. 30000" />
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setStep(1)} className="flex-1 py-3.5 rounded-full border border-slate-300 text-xs font-bold uppercase tracking-wider text-slate-700 hover:bg-slate-50 transition-all">
                    ← Back
                  </button>
                  <button
                    type="button"
                    disabled={!canProceedStep2}
                    onClick={() => setStep(3)}
                    className="btn-lime flex-1 justify-center disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Continue
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Contact */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-[#0284C7]">
                    <Truck className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-[#0F172A] uppercase">Contact Details</h2>
                    <p className="text-xs text-slate-500">For instant quotation dispatch & follow-up</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-2">Full Name *</label>
                    <input value={name} onChange={(e) => setName(e.target.value)} className="form-input" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-2">Company Name</label>
                    <input value={company2} onChange={(e) => setCompany2(e.target.value)} className="form-input" placeholder="Company (optional)" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-2">Phone / WhatsApp *</label>
                    <input value={phone} onChange={(e) => setPhone(e.target.value)} className="form-input" placeholder="+968 9820 3596" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-2">Email Address</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="form-input" placeholder="your@email.com" />
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setStep(2)} className="flex-1 py-3.5 rounded-full border border-slate-300 text-xs font-bold uppercase tracking-wider text-slate-700 hover:bg-slate-50 transition-all">
                    ← Back
                  </button>
                  <button
                    type="button"
                    disabled={!canProceedStep3}
                    onClick={handleCalculate}
                    className="btn-lime flex-1 justify-center disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <Calculator className="h-4 w-4" />
                    Calculate Estimate
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: Result */}
            {step === 4 && estimate && (
              <div className="space-y-6">
                <div className="text-center pb-8 border-b border-slate-100">
                  <span className="badge-lime text-xs mb-3">ESTIMATED FREIGHT RATE</span>
                  <p className="text-4xl sm:text-5xl font-black text-[#0F172A] mt-2 font-mono">
                    <span className="text-[#0284C7]">OMR</span> {estimate.low.toLocaleString()}
                    <span className="text-2xl text-slate-400"> – </span>
                    {estimate.high.toLocaleString()}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-500 mt-2 font-medium">
                    Estimated for {vehicle} · ~{estimate.dist} km transit · {cargo}
                  </p>
                </div>

                {/* Summary Chips */}
                <div className="rounded-2xl bg-[#F8FAFC] p-6 grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-slate-400 font-bold uppercase block">ROUTE</span>
                    <strong className="text-sm text-[#0F172A]">{origin} ➔ {dest}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 font-bold uppercase block">VEHICLE & WEIGHT</span>
                    <strong className="text-sm text-[#0F172A]">{vehicle} ({weight}T)</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 font-bold uppercase block">CARGO TYPE</span>
                    <strong className="text-sm text-[#0F172A]">{cargo}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 font-bold uppercase block">CLIENT</span>
                    <strong className="text-sm text-[#0F172A]">{name} {company2 && `(${company2})`}</strong>
                  </div>
                </div>

                {/* WhatsApp Button */}
                <a
                  href={`https://wa.me/${company.whatsapp}?text=${buildWhatsappMessage()}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-lime w-full py-4 text-sm font-black justify-center shadow-xl"
                >
                  <MessageCircle className="h-5 w-5 fill-current" />
                  SUBMIT TO WHATSAPP DESK FOR CONFIRMATION
                </a>

                <button
                  type="button"
                  onClick={() => { setStep(1); setEstimate(null); setOrigin(""); setDest(""); setCargo(""); setVehicle(""); setWeight(""); setValue(""); setName(""); setCompany2(""); setPhone(""); setEmail(""); }}
                  className="w-full py-3 rounded-full border border-slate-300 text-xs font-bold uppercase tracking-wider text-slate-600 hover:bg-slate-50 transition-all"
                >
                  Calculate Another Route Quote
                </button>
              </div>
            )}

          </div>

          <div className="mt-8 rounded-2xl bg-white border border-slate-200 p-5 flex items-center gap-3 text-xs text-slate-500">
            <Info className="h-4 w-4 text-[#0284C7] shrink-0" />
            <span>
              Estimates are standard baseline freight rates and exclude extraordinary border demurrage or customs duty taxes. Confirmed by dispatch desk in 30 minutes.
            </span>
          </div>

        </div>
      </section>
    </div>
  );
}
