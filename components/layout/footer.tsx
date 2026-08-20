import Link from "next/link";
import { Phone, MessageSquare, ShieldCheck, Mail, MapPin, ArrowRight } from "lucide-react";

import { BrandLogo } from "@/components/common/brand-logo";
import { company, contactInfo } from "@/lib/constants";

const socialLinks = [
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    href: "https://tiktok.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 2.89 3.5 2.74 1.28-.06 2.45-.87 2.87-2.07.19-.51.27-1.06.27-1.61.02-5.46-.01-10.92.01-16.38z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://youtube.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer className="bg-white text-[#0F172A] border-t border-slate-200">
      
      {/* TOP CALLOUT BAR */}
      <div className="bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight leading-snug">
              Ready to coordinate your next road shipment across the GCC?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 font-normal">
              Direct routes, verified customs clearance, and real-time GPS tracking from Sohar, Oman.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0 w-full sm:w-auto">
            <a
              href={`tel:${contactInfo.phone}`}
              aria-label={`Call Gujjar Transport at ${contactInfo.phone}`}
              className="btn-lime text-xs px-6 py-3.5 shadow-md flex items-center justify-center gap-2 flex-1 sm:flex-initial"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{contactInfo.phone}</span>
            </a>
            <a
              href={`https://wa.me/${company.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat with Gujjar Transport operations desk on WhatsApp"
              className="px-6 py-3.5 rounded-full bg-[#25D366] text-white font-bold text-xs hover:bg-[#20bd5a] transition-all flex items-center justify-center gap-2 shadow-md flex-1 sm:flex-initial"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              <span>WhatsApp Dispatch</span>
            </a>
          </div>
        </div>
      </div>

      {/* MAIN WHITE FOOTER GRID */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-10 lg:gap-8">
          
          {/* Col 1: Brand & Logo (Mobile: Full width) */}
          <div className="sm:col-span-2 md:col-span-4 space-y-4">
            <Link href="/" className="inline-block group" aria-label="Gujjar Transport Home">
              <BrandLogo size="lg" theme="light" />
            </Link>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-sm font-normal">
              Dedicated full truckload (FTL), temperature-controlled cold chain, and customs clearance connecting Oman, UAE, Saudi Arabia, Qatar, Bahrain, and Kuwait.
            </p>

            {/* Official Social Media SVG Vector Icons */}
            <div className="flex items-center gap-2.5 pt-1" aria-label="Social media links">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Follow Gujjar Transport on ${s.name}`}
                  className="h-9 w-9 rounded-full bg-slate-100 border border-slate-200 hover:bg-[#84CC16] hover:text-[#070D1E] hover:border-[#84CC16] text-slate-700 flex items-center justify-center transition-all duration-200 shadow-sm hover:scale-105"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Our Services */}
          <div className="sm:col-span-1 md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] border-b border-slate-100 pb-2">
              Our Services
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 font-medium">
              <li>
                <Link href="/services" className="hover:text-[#4D7C0F] transition-colors block py-0.5">Full Truckload (FTL)</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#4D7C0F] transition-colors block py-0.5">Shared Cargo (LTL)</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#4D7C0F] transition-colors block py-0.5">Cross-Border GCC Freight</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#4D7C0F] transition-colors block py-0.5">Cold Chain Reefer Trucks</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#4D7C0F] transition-colors block py-0.5">Heavy Equipment Low-Bed</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#4D7C0F] transition-colors block py-0.5">Border Customs Clearance</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Company */}
          <div className="sm:col-span-1 md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] border-b border-slate-100 pb-2">
              Company
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 font-medium">
              <li>
                <Link href="/about" className="hover:text-[#4D7C0F] transition-colors block py-0.5">About Us</Link>
              </li>
              <li>
                <Link href="/fleet" className="hover:text-[#4D7C0F] transition-colors block py-0.5">Our Fleet</Link>
              </li>
              <li>
                <Link href="/network" className="hover:text-[#4D7C0F] transition-colors block py-0.5">GCC Coverage</Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#4D7C0F] transition-colors block py-0.5">Operations Gallery</Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#4D7C0F] transition-colors block py-0.5">FAQ & Support</Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Quick Links */}
          <div className="sm:col-span-1 md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] border-b border-slate-100 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 font-medium">
              <li>
                <Link href="/tracking" className="hover:text-[#4D7C0F] transition-colors block py-0.5">Track Shipment</Link>
              </li>
              <li>
                <Link href="/quote" className="hover:text-[#4D7C0F] transition-colors block py-0.5">Online Quote</Link>
              </li>
              <li>
                <Link href="/network" className="hover:text-[#4D7C0F] transition-colors block py-0.5">Border Guide</Link>
              </li>
              <li>
                <Link href="/network" className="hover:text-[#4D7C0F] transition-colors block py-0.5">Customs Docs</Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#4D7C0F] transition-colors block py-0.5">Help Center</Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Help Center */}
          <div className="sm:col-span-1 md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] border-b border-slate-100 pb-2">
              Help Center
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 font-medium">
              <li>
                <Link href="/contact" className="hover:text-[#4D7C0F] transition-colors block py-0.5">Contact Us</Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#4D7C0F] transition-colors block py-0.5">Route Guidelines</Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#4D7C0F] transition-colors block py-0.5">Terms of Transport</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#4D7C0F] transition-colors block py-0.5">Sohar Depot Map</Link>
              </li>
              <li>
                <a href={`mailto:${contactInfo.email}`} className="hover:text-[#4D7C0F] transition-colors block py-0.5">Email Support</a>
              </li>
            </ul>
          </div>

        </div>

        {/* BOTTOM COPYRIGHT & COMPLIANCE (With extra pb on mobile for WhatsApp floating button clearance) */}
        <div className="mt-12 sm:mt-16 pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-normal pb-28 sm:pb-0 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <ShieldCheck className="h-4 w-4 text-[#84CC16] shrink-0" />
            <span>© {new Date().getFullYear()} {company.name}. All rights reserved. Commercial Registration: Oman.</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-[11px] sm:text-xs">
            <Link href="/faq" className="hover:text-slate-800 transition-colors">Privacy Policy</Link>
            <Link href="/faq" className="hover:text-slate-800 transition-colors">Terms of Carriage</Link>
            <Link href="/faq" className="hover:text-slate-800 transition-colors">Customs Compliance</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
