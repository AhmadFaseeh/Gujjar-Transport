"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Phone, Menu, X, ArrowRight } from "lucide-react";

import { BrandLogo } from "@/components/common/brand-logo";
import { company, navigationLinks, contactInfo } from "@/lib/constants";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-md"
          : "bg-white border-b border-slate-200/80"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[4.75rem] gap-2 lg:gap-4">
          
          {/* LOGO (LIGHT THEME) */}
          <Link href="/" className="group shrink-0 py-1" onClick={() => setIsOpen(false)}>
            <BrandLogo size="md" theme="light" />
          </Link>

          {/* DESKTOP NAVIGATION (2XL SCREENS) */}
          <nav className="hidden 2xl:flex items-center gap-1">
            {navigationLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-3.5 py-2 text-sm font-bold whitespace-nowrap rounded-xl transition-all duration-200 ${
                    active
                      ? "text-[#4D7C0F] bg-lime-50"
                      : "text-slate-700 hover:text-[#0F172A] hover:bg-slate-100/70"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#84CC16] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* NAVIGATION FOR XL SCREENS (COMPACT) */}
          <nav className="hidden xl:flex 2xl:hidden items-center gap-0.5">
            {navigationLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-2.5 py-2 text-[13px] font-bold whitespace-nowrap rounded-lg transition-all duration-200 ${
                    active
                      ? "text-[#4D7C0F] bg-lime-50"
                      : "text-slate-700 hover:text-[#0F172A] hover:bg-slate-100/70"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-[#84CC16] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* DESKTOP ACTIONS */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <Link
              href="/tracking"
              className="hidden xl:inline-flex px-4 py-2.5 text-xs font-bold text-slate-700 uppercase tracking-wider rounded-full border border-slate-300 hover:border-[#84CC16] hover:text-[#4D7C0F] hover:bg-lime-50/50 transition-all whitespace-nowrap"
            >
              Track Order
            </Link>
            
            <Link
              href="/quote"
              className="btn-lime text-xs px-5 py-2.5 whitespace-nowrap shadow-md"
            >
              <span>Book Shipment</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-[#0F172A] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1E293B] transition-all whitespace-nowrap shadow-sm"
            >
              Contact Us
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            className="xl:hidden flex items-center justify-center h-11 w-11 rounded-2xl border border-slate-200 bg-slate-50 text-slate-800 hover:border-[#84CC16] hover:text-[#4D7C0F] transition-all shrink-0 shadow-sm"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((v) => !v)}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

        </div>
      </div>

      {/* MOBILE MENU DRAWER */}
      {isOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white shadow-2xl animate-fade-in">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-2">
            
            {/* Quick Contact Bar */}
            <div className="grid grid-cols-2 gap-3 pb-4 mb-4 border-b border-slate-200">
              <a
                href={`tel:${contactInfo.phone}`}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-50 py-3 text-xs font-bold text-slate-800 uppercase tracking-wider shadow-sm"
              >
                <Phone className="h-3.5 w-3.5 text-[#65A30D]" />
                Call Us
              </a>
              <a
                href={`https://wa.me/${company.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-[#84CC16] py-3 text-xs font-black text-[#070D1E] uppercase tracking-wider shadow-md"
              >
                <span>💬</span>
                WhatsApp
              </a>
            </div>

            {/* Navigation Links */}
            <div className="space-y-1">
              <Link
                href="/"
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-wider transition-all ${
                  pathname === "/"
                    ? "text-[#4D7C0F] bg-lime-50 border border-[#84CC16]/40"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
                onClick={() => setIsOpen(false)}
              >
                <span>Home</span>
                <ArrowRight className="h-4 w-4 opacity-50" />
              </Link>

              {navigationLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-wider transition-all ${
                    isActive(link.href)
                      ? "text-[#4D7C0F] bg-lime-50 border border-[#84CC16]/40"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  <span>{link.label}</span>
                  <ArrowRight className="h-4 w-4 opacity-50" />
                </Link>
              ))}

              <Link
                href="/contact"
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-wider transition-all ${
                  isActive("/contact")
                    ? "text-[#4D7C0F] bg-lime-50 border border-[#84CC16]/40"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
                onClick={() => setIsOpen(false)}
              >
                <span>Contact Us</span>
                <ArrowRight className="h-4 w-4 opacity-50" />
              </Link>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 grid grid-cols-2 gap-3 border-t border-slate-200">
              <Link
                href="/tracking"
                className="flex items-center justify-center py-3.5 rounded-2xl border border-slate-300 text-xs font-black text-slate-800 uppercase tracking-wider hover:border-[#84CC16]"
                onClick={() => setIsOpen(false)}
              >
                Track Order
              </Link>
              <Link
                href="/quote"
                className="btn-lime text-xs py-3.5 justify-center shadow-md"
                onClick={() => setIsOpen(false)}
              >
                Book Shipment
              </Link>
            </div>

          </div>
        </div>
      )}
    </header>
  );
}
