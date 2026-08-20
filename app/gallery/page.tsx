"use client";

import type { Metadata } from "next";
import Link from "next/link";
import { useState } from "react";
import { X, ArrowRight, ZoomIn } from "lucide-react";

import { PageHero } from "@/components/common/page-hero";

const categories = ["All", "Fleet Lineup", "Cross-Border Routes", "Heavy Machinery", "Cold Chain", "Operations"] as const;

const galleryItems = [
  {
    title: "40ft Heavy Trailer Dispatch",
    description: "Our long-haul trailers ready for GCC cross-border runs at Sohar Depot.",
    category: "Fleet Lineup",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Pickup & Light Commercial Fleet",
    description: "Vehicles for fast urban and city-to-city dispatches in Oman.",
    category: "Fleet Lineup",
    image: "https://images.unsplash.com/photo-1559297434-fae8a1916a79?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "10-Ton Heavy Duty Trucks",
    description: "Commercial trucks engineered for sustained Gulf highway freight.",
    category: "Fleet Lineup",
    image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Al Wajajah Oman–UAE Border Crossing",
    description: "Our transport units clearing customs at the Al Wajajah checkpoint.",
    category: "Cross-Border Routes",
    image: "https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Sohar–Riyadh Desert Corridor",
    description: "Long-haul Saudi Arabia freight via Al Batha border crossing.",
    category: "Cross-Border Routes",
    image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Dubai & Jebel Ali Distribution Hub",
    description: "Coordinating freight staging across Dubai industrial zones.",
    category: "Cross-Border Routes",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Heavy Excavator & Plant Transport",
    description: "Multi-axle low-bed trailer delivering construction machinery.",
    category: "Heavy Machinery",
    image: "https://images.unsplash.com/photo-1580901368919-7738efb0f87e?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Construction Crane & Boom Lift Haul",
    description: "Industrial equipment transit with complete permits and route surveys.",
    category: "Heavy Machinery",
    image: "https://images.unsplash.com/photo-1580901368919-7738efb0f87e?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Pharmaceutical Cold Chain Transport",
    description: "Reefer trailers maintaining 2–8°C for sensitive medical supplies.",
    category: "Cold Chain",
    image: "https://images.unsplash.com/photo-1586528116493-a029325540fa?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Food Grade Refrigerated Fleet",
    description: "Temperature-controlled road freight for fresh food and perishables.",
    category: "Cold Chain",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Sohar Depot Loading Operations",
    description: "Staging and vehicle preparation at our Sohar Industrial Area hub.",
    category: "Operations",
    image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Cross-Border Customs Coordination",
    description: "Customs declaration specialists verifying clearance documentation.",
    category: "Operations",
    image: "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&w=1000&q=80",
  },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<typeof categories[number]>("All");
  const [lightbox, setLightbox] = useState<typeof galleryItems[number] | null>(null);

  const filtered = activeCategory === "All" ? galleryItems : galleryItems.filter((i) => i.category === activeCategory);

  return (
    <div>
      <PageHero
        eyebrow="Operations Gallery"
        title="Live Road Freight & Fleet Operations"
        description="A visual showcase of our commercial truck fleet, GCC cross-border routes, heavy low-bed machinery hauling, and cold chain operations across the Gulf."
        image="https://images.unsplash.com/photo-1586528116493-a029325540fa?auto=format&fit=crop&w=1000&q=85"
        badgeText="Sohar Depot Operations"
        stats={{ label: "Active GCC Fleet Units", value: "50+ Vehicles" }}
      >
        <Link href="/quote" className="btn-lime text-xs shadow-md">
          Request Vehicle Quote
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link href="/fleet" className="btn-dark text-xs shadow-sm">
          Explore Fleet Catalog
        </Link>
      </PageHero>

      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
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
                {cat !== "All" && (
                  <span className="ml-1.5 opacity-60">
                    ({galleryItems.filter((f) => f.category === cat).length})
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <div
                key={item.title}
                onClick={() => setLightbox(item)}
                className="rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 cursor-pointer group"
              >
                <div className="h-64 relative overflow-hidden bg-slate-100">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('${item.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070D1E]/75 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                  <div className="absolute top-4 left-4">
                    <span className="badge-dark text-[10px] backdrop-blur-md">
                      {item.category}
                    </span>
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/25">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#84CC16] text-[#070D1E] shadow-xl">
                      <ZoomIn className="h-5 w-5 stroke-[2.5]" />
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-base font-black text-[#0F172A] mb-1 group-hover:text-[#4D7C0F] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Lightbox Modal */}
          {lightbox && (
            <div className="modal-overlay" onClick={() => setLightbox(null)}>
              <div
                className="relative max-w-2xl w-full rounded-3xl bg-white p-8 shadow-2xl border border-slate-200 animate-fade-in"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  className="absolute top-5 right-5 h-9 w-9 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 flex items-center justify-center transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>

                <div className="h-72 sm:h-80 rounded-2xl overflow-hidden mb-6 relative">
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url('${lightbox.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070D1E]/75 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="badge-lime text-[10px] mb-1 block w-max">
                      {lightbox.category}
                    </span>
                    <h3 className="text-xl font-black text-white">{lightbox.title}</h3>
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mb-6 font-medium">
                  {lightbox.description}
                </p>

                <div className="flex gap-3">
                  <Link href="/quote" className="btn-lime flex-1 justify-center py-3.5 text-xs shadow-md">
                    Book Road Transport Now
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
