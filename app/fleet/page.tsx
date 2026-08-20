"use client";

import type { Metadata } from "next";
import Link from "next/link";
import { useState } from "react";
import { Truck, Package, Thermometer, Weight, ArrowRight, CheckCircle, Info, X } from "lucide-react";

import { PageHero } from "@/components/common/page-hero";

const categories = ["All Vehicles", "Light Commercial", "Heavy Haulage", "Specialized"] as const;

const fleet = [
  {
    name: "Pickup Truck (1–2T)",
    capacity: "1–2 Ton",
    category: "Light Commercial",
    image: "https://images.unsplash.com/photo-1559297434-fae8a1916a79?auto=format&fit=crop&w=800&q=80",
    dimensions: "3.5m × 1.8m × 1.5m",
    payload: "Up to 2,000 kg",
    ideal: "Fast local dispatches, city-to-city, last-mile delivery",
    features: ["Fast dispatch", "Urban maneuverability", "Daily rental available", "24/7 availability"],
  },
  {
    name: "1 Ton Covered Truck",
    capacity: "1 Ton",
    category: "Light Commercial",
    image: "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&w=800&q=80",
    dimensions: "4.5m × 2.0m × 2.0m",
    payload: "Up to 1,000 kg",
    ideal: "Urban deliveries, small commercial cargo, office moves",
    features: ["Compact & efficient", "Urban routing", "Covered cargo area", "Flexible scheduling"],
  },
  {
    name: "3 Ton Freight Truck",
    capacity: "3 Ton",
    category: "Light Commercial",
    image: "https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?auto=format&fit=crop&w=800&q=80",
    dimensions: "6.0m × 2.2m × 2.3m",
    payload: "Up to 3,000 kg",
    ideal: "Regional cargo, cross-border movement, retail deliveries",
    features: ["Regional routing", "Curtain-side access", "Pallet-compatible", "GPS tracked"],
  },
  {
    name: "7 Ton Cargo Truck",
    capacity: "7 Ton",
    category: "Heavy Haulage",
    image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=800&q=80",
    dimensions: "8.0m × 2.4m × 2.5m",
    payload: "Up to 7,000 kg",
    ideal: "Medium-scale freight, GCC trade routes, factory-to-port",
    features: ["GCC cross-border", "Hydraulic tailgate", "Multiple loading points", "Fleet tracking"],
  },
  {
    name: "10 Ton Heavy Truck",
    capacity: "10 Ton",
    category: "Heavy Haulage",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80",
    dimensions: "9.5m × 2.4m × 2.6m",
    payload: "Up to 10,000 kg",
    ideal: "Industrial cargo, large commercial shipments, bulk freight",
    features: ["Long-haul certified", "Full curtain / box options", "SABER / customs compliant", "Live GPS"],
  },
  {
    name: "40ft Flatbed & Curtain Trailer",
    capacity: "25–30 Ton",
    category: "Heavy Haulage",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
    dimensions: "12.2m × 2.5m × 2.7m",
    payload: "Up to 30,000 kg",
    ideal: "Standard container freight, high-volume GCC cross-border FTL",
    features: ["High payload capacity", "Full container compatible", "Cross-border permits", "Dedicated FTL"],
  },
  {
    name: "Low Bed Specialized Trailer",
    capacity: "Up to 60 Ton",
    category: "Specialized",
    image: "https://images.unsplash.com/photo-1580901368919-7738efb0f87e?auto=format&fit=crop&w=800&q=80",
    dimensions: "Multi-axle extendable (custom specs)",
    payload: "Up to 60,000 kg",
    ideal: "Heavy construction machinery, oversized equipment, plant gear",
    features: ["Heavy load permits", "Escort coordination", "Route clearance surveyed", "Hydraulic ramps"],
  },
  {
    name: "Refrigerated (Reefer) Trailer",
    capacity: "20 Ton",
    category: "Specialized",
    image: "https://images.unsplash.com/photo-1586528116493-a029325540fa?auto=format&fit=crop&w=800&q=80",
    dimensions: "12.2m × 2.4m × 2.4m",
    payload: "Up to 20,000 kg",
    ideal: "Pharmaceutical cold chain, fresh produce, frozen food, dairy",
    features: ["-25°C to +25°C control", "Continuous data logger", "Certified pharma grade", "Backup power unit"],
  },
];

export default function FleetPage() {
  const [activeCategory, setActiveCategory] = useState<typeof categories[number]>("All Vehicles");
  const [selectedVehicle, setSelectedVehicle] = useState<typeof fleet[0] | null>(null);

  const filteredFleet = activeCategory === "All Vehicles"
    ? fleet
    : fleet.filter((v) => v.category === activeCategory);

  return (
    <div>
      <PageHero
        eyebrow="Commercial Fleet Catalog"
        title="Modern Fleet for Every Road Freight Requirement"
        description="Explore our versatile commercial truck fleet — from 1-ton city pickups to 40ft heavy trailers, multi-axle low-beds, and temperature-controlled reefers connecting all 6 GCC nations."
        image="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1000&q=85"
        badgeText="Verified Commercial Fleet"
        stats={{ label: "Payload Capacity Range", value: "1 Ton to 60 Tons" }}
      >
        <Link href="/quote" className="btn-lime text-xs shadow-md">
          Request Vehicle Quote
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link href="/contact" className="btn-dark text-xs shadow-sm">
          Speak With Dispatch
        </Link>
      </PageHero>

      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                  activeCategory === cat
                    ? "bg-[#0F172A] text-[#84CC16] shadow-md"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                {cat}
                {cat !== "All Vehicles" && (
                  <span className="ml-1.5 opacity-60">
                    ({fleet.filter((f) => f.category === cat).length})
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Vehicle Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredFleet.map((vehicle) => (
              <div
                key={vehicle.name}
                className="rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
              >
                {/* Real Vehicle Image */}
                <div className="h-48 relative overflow-hidden bg-slate-100">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('${vehicle.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070D1E]/80 via-transparent to-transparent opacity-60" />
                  
                  <div className="absolute top-3.5 left-3.5">
                    <span className="badge-dark text-[10px] backdrop-blur-md">
                      {vehicle.category}
                    </span>
                  </div>

                  <div className="absolute bottom-3.5 right-3.5">
                    <span className="badge-lime text-[10px] shadow-md">
                      {vehicle.capacity}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-black text-[#0F172A] mb-1 group-hover:text-[#4D7C0F] transition-colors">
                      {vehicle.name}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-4">
                      {vehicle.ideal}
                    </p>

                    <div className="space-y-1.5 mb-5 text-xs text-slate-600">
                      <div className="flex items-center justify-between py-1 border-b border-slate-100">
                        <span className="text-slate-400">Dimensions:</span>
                        <strong className="text-[#0F172A]">{vehicle.dimensions}</strong>
                      </div>
                      <div className="flex items-center justify-between py-1 border-b border-slate-100">
                        <span className="text-slate-400">Max Payload:</span>
                        <strong className="text-[#0F172A]">{vehicle.payload}</strong>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 flex gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedVehicle(vehicle)}
                      className="flex-1 py-2.5 rounded-xl border border-slate-200 hover:border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-all uppercase tracking-wider"
                    >
                      Specs
                    </button>
                    <Link
                      href="/quote"
                      className="btn-lime text-xs py-2.5 px-4"
                    >
                      Book
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* MODAL */}
          {selectedVehicle && (
            <div className="modal-overlay" onClick={() => setSelectedVehicle(null)}>
              <div
                className="relative max-w-lg w-full rounded-3xl bg-white p-8 shadow-2xl border border-slate-200 animate-fade-in"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setSelectedVehicle(null)}
                  className="absolute top-5 right-5 h-9 w-9 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 flex items-center justify-center transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>

                <div className="h-44 rounded-2xl overflow-hidden mb-6 relative">
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url('${selectedVehicle.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070D1E]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="badge-lime text-[10px] mb-1 block w-max">
                      {selectedVehicle.category}
                    </span>
                    <h3 className="text-xl font-black text-white">{selectedVehicle.name}</h3>
                  </div>
                </div>

                <div className="space-y-3 text-xs mb-6">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex justify-between">
                    <span className="text-slate-500 font-bold uppercase">Rated Capacity</span>
                    <strong className="text-[#0F172A]">{selectedVehicle.capacity} ({selectedVehicle.payload})</strong>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex justify-between">
                    <span className="text-slate-500 font-bold uppercase">Bed Dimensions</span>
                    <strong className="text-[#0F172A]">{selectedVehicle.dimensions}</strong>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-slate-500 font-bold uppercase block mb-1">Ideal Route & Cargo</span>
                    <p className="text-slate-700 font-medium">{selectedVehicle.ideal}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Link href="/quote" className="btn-lime flex-1 justify-center py-3.5 text-xs">
                    Get Quote For This Vehicle
                  </Link>
                </div>
              </div>
            </div>
          )}

        </div>
      </section>
    </div>
  );
}
