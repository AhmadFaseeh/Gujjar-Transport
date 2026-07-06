import Link from "next/link";

import { BrandMark } from "@/components/common/brand-mark";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

const contactItems = [
  { label: "+971 50 123 4567", href: "tel:+971501234567" },
  { label: "info@gujjartransport.com", href: "mailto:info@gujjartransport.com" },
  { label: "Dubai, UAE", href: "#contact" },
];

const countries = ["Oman", "Saudi Arabia", "Qatar", "Kuwait", "Bahrain", "UAE"];

const trustBadges = [
  "Safe & Secure",
  "On-Time Delivery",
  "Experienced Team",
  "GCC Coverage",
];

export function PremiumHero() {
  return (
    <section className="relative overflow-hidden bg-[#050806] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(200,168,75,0.18),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.08),_transparent_24%)]" />

      <div className="relative">
        <div className="border-b border-white/10 bg-[#0c130f]">
          <Container className="flex flex-col gap-3 py-3 text-sm text-white/80 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-3 sm:gap-5">
              {contactItems.map((item) => (
                <Link key={item.label} href={item.href} className="transition hover:text-[#c8a84b]">
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm">
              <span>EN</span>
              <span className="text-white/40">|</span>
              <span className="text-[#c8a84b]">اردو</span>
            </div>
          </Container>
        </div>

        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050806]/95 backdrop-blur">
          <Container className="flex items-center justify-between py-4">
            <BrandMark compact />
            <nav className="hidden items-center gap-6 text-sm font-medium text-white/80 md:flex">
              <Link href="#about" className="transition hover:text-[#c8a84b]">
                About
              </Link>
              <Link href="#services" className="transition hover:text-[#c8a84b]">
                Services
              </Link>
              <Link href="#fleet" className="transition hover:text-[#c8a84b]">
                Fleet
              </Link>
              <Link href="#contact" className="transition hover:text-[#c8a84b]">
                Contact
              </Link>
            </nav>
          </Container>
        </header>

        <Container className="grid gap-10 py-14 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-20">
          <div className="max-w-2xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-[#c8a84b]">
              Premium Gulf Logistics
            </p>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Moving Your Business Across The Gulf
            </h1>
            <p className="mt-5 text-lg leading-8 text-white/70 sm:text-xl">
             trusted logistics, fast customs coordination, and reliable freight movement for ambitious businesses throughout the GCC.
            </p>
            <p className="mt-3 text-lg font-medium text-[#c8a84b]">نحن نوصل أعمالكم بثقة عبر الخليج</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="#quote" className="w-full sm:w-auto bg-[#c8a84b] text-[#050806] hover:bg-[#e0bf5b]">
                Get Quote
              </Button>
              <Button
                href="https://wa.me/971501234567"
                variant="secondary"
                className="w-full border-white/20 bg-white/10 text-white hover:border-[#c8a84b] hover:text-[#c8a84b] sm:w-auto"
              >
                WhatsApp
              </Button>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {trustBadges.map((badge) => (
                <div
                  key={badge}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-3 text-center text-sm font-medium text-white/90"
                >
                  {badge}
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] bg-[#c8a84b]/20" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#101714] p-4 shadow-[0_25px_80px_rgba(0,0,0,0.35)] sm:p-6">
              <div className="rounded-[1.5rem] border border-white/10 bg-[#0b120f] p-4 sm:p-6">
                <svg viewBox="0 0 420 280" role="img" aria-label="Premium logistics truck illustration" className="h-auto w-full">
                  <rect x="26" y="56" width="368" height="180" rx="28" fill="#0f1714" />
                  <path d="M62 176h126" stroke="#f4f1e8" strokeWidth="8" strokeLinecap="round" />
                  <path d="M88 176l30-48h92l42 48" fill="none" stroke="#c8a84b" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M226 176h92" stroke="#f4f1e8" strokeWidth="8" strokeLinecap="round" />
                  <path d="M248 138h68" stroke="#f4f1e8" strokeWidth="8" strokeLinecap="round" />
                  <path d="M102 196h64" stroke="#f4f1e8" strokeWidth="8" strokeLinecap="round" />
                  <circle cx="126" cy="198" r="24" fill="#c8a84b" />
                  <circle cx="292" cy="198" r="24" fill="#c8a84b" />
                  <rect x="94" y="84" width="92" height="36" rx="10" fill="#c8a84b" />
                  <path d="M108 102h64" stroke="#0b120f" strokeWidth="6" strokeLinecap="round" />
                  <path d="M180 72c28-18 54-26 86-26" stroke="#f4f1e8" strokeWidth="8" strokeLinecap="round" />
                  <path d="M278 66l38 20" stroke="#f4f1e8" strokeWidth="8" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </div>
        </Container>

        <div className="border-t border-white/10 bg-[#0c130f]">
          <Container className="flex flex-wrap items-center justify-center gap-3 py-4 text-sm font-medium text-white/80 sm:gap-6">
            {countries.map((country) => (
              <span key={country} className="rounded-full border border-white/10 bg-white/5 px-3 py-2">
                {country}
              </span>
            ))}
          </Container>
        </div>
      </div>
    </section>
  );
}
