"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  Send,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Headphones,
} from "lucide-react";

import { PageHero } from "@/components/common/page-hero";
import { company, contactInfo } from "@/lib/constants";

const contactCards = [
  {
    icon: Phone,
    title: "Call Direct Desk",
    line1: contactInfo.phone,
    line2: "Direct Operations Hotline",
    sub: "Available 8:00 AM – 8:00 PM (GST)",
    action: `tel:${contactInfo.phone}`,
    actionLabel: "Call Now",
    isWhatsApp: false,
  },
  {
    icon: MessageSquare,
    title: "WhatsApp Dispatch",
    line1: contactInfo.whatsapp,
    line2: "Instant Live Coordination",
    sub: "Average reply: under 10 mins (24/7)",
    action: `https://wa.me/${company.whatsapp}?text=${encodeURIComponent("Hello Gujjar Transport, I need a road freight quote.")}`,
    actionLabel: "Chat on WhatsApp",
    isWhatsApp: true,
  },
  {
    icon: Mail,
    title: "Official Email Support",
    line1: contactInfo.email,
    line2: "Freight RFPs & Docs",
    sub: "Response within 2 business hours",
    action: `mailto:${contactInfo.email}`,
    actionLabel: "Send Email",
    isWhatsApp: false,
  },
  {
    icon: MapPin,
    title: "Sohar Operating Depot",
    line1: "Sohar Industrial Area",
    line2: "Sohar, Sultanate of Oman",
    sub: "Near Port Logistics Corridor",
    action: "#map",
    actionLabel: "View Location",
    isWhatsApp: false,
  },
];

const businessHours = [
  { day: "Saturday – Thursday (Operations)", hours: "8:00 AM – 8:00 PM", status: "Active" },
  { day: "Friday (On-Call Dispatch)", hours: "2:00 PM – 8:00 PM", status: "Active" },
  { day: "24/7 GCC Emergency Hotline", hours: "Available 24 Hours / 7 Days", status: "24/7 Live" },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Please enter your full name.";
    if (!form.phone.trim()) errs.phone = "Please enter your contact phone number.";
    if (!form.message.trim()) errs.message = "Please describe your shipment details.";
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    const text = `*New Inquiry from Website Contact Page*\n\n*Name:* ${form.name}\n*Phone:* ${form.phone}\n*Email:* ${form.email || "Not provided"}\n*Subject:* ${form.subject || "General Freight Inquiry"}\n*Message:* ${form.message}`;
    const url = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
    setSubmitted(true);
  };

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  return (
    <div>
      <PageHero
        eyebrow="Contact & Regional Dispatch"
        title="Speak Directly with Our GCC Logistics Specialists"
        description="Whether you need an immediate road freight quote, route planning guidance, customs clearance advice, or fleet scheduling, our Sohar operations team is ready 24/7."
        image="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1000&q=85"
        badgeText="24/7 Regional Support"
        stats={{ label: "Average WhatsApp Reply", value: "< 10 Mins" }}
      >
        <a
          href={`https://wa.me/${company.whatsapp}`}
          target="_blank"
          rel="noreferrer"
          className="btn-lime text-xs "
        >
          Message on WhatsApp
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </PageHero>

      {/* 4 CONTACT TOP CARDS */}
      <section className="bg-white py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {contactCards.map((card) => (
              <div
                key={card.title}
                className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 flex flex-col justify-between hover:border-[#84CC16] hover:bg-white hover:shadow-lg transition-all duration-300 group"
              >
                <div>
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl border mb-4 shadow-sm group-hover:scale-105 transition-transform ${
                    card.isWhatsApp
                      ? "bg-[#25D366]/10 border-[#25D366]/30 text-[#25D366]"
                      : "bg-white border-slate-200 text-[#4D7C0F]"
                  }`}>
                    <card.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-base font-bold text-[#0F172A] mb-1">{card.title}</h3>
                  <p className="text-sm font-semibold text-[#0F172A] break-words">{card.line1}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{card.line2}</p>
                </div>
                
                <div className="mt-6 pt-4 border-t border-slate-200">
                  <p className="text-[11px] text-slate-400 mb-3">{card.sub}</p>
                  <a
                    href={card.action}
                    target={card.isWhatsApp ? "_blank" : undefined}
                    rel={card.isWhatsApp ? "noreferrer" : undefined}
                    className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                      card.isWhatsApp ? "text-[#25D366] hover:underline" : "text-[#4D7C0F] hover:underline"
                    }`}
                  >
                    <span>{card.actionLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FORM + HOURS SECTION */}
      <section className="bg-[#F8FAFC] py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-12 lg:grid-cols-12 items-start">
          
          {/* LEFT: Business Hours & Dispatch Info (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="badge-lime text-xs mb-3">Operating Hours</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight mb-3">
                Always Available for Urgent GCC Road Freight
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed font-normal">
                Our main administrative headquarters is open six days a week, while our live fleet telemetry monitoring and road driver coordinators operate around the clock.
              </p>
            </div>

            {/* Operating Schedule Card */}
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2 text-slate-800 font-bold text-sm">
                  <Clock className="h-4 w-4 text-[#84CC16]" />
                  <span>Weekly Operations Schedule</span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-lime-50 border border-lime-200 text-[10px] font-bold text-[#4D7C0F]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#84CC16] animate-pulse" />
                  Live Desk
                </span>
              </div>
              <div className="space-y-3.5">
                {businessHours.map((h) => (
                  <div key={h.day} className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-3 last:border-b-0 last:pb-0 gap-1">
                    <span className="text-xs font-semibold text-[#0F172A]">{h.day}</span>
                    <span className="text-xs text-[#4D7C0F] font-bold">{h.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 24/7 Hotline Callout Card */}
            <div className="rounded-3xl border border-slate-800 bg-[#0F172A] p-7 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#84CC16]/10 rounded-full blur-2xl pointer-events-none" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 text-[#84CC16] text-xs font-bold mb-2">
                  <Headphones className="h-4 w-4" />
                  <span>Emergency Cargo Support</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Need an Emergency Truck Dispatched?</h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-5 font-normal">
                  Our on-call road transport specialists can mobilize FTL trailers within hours from Sohar across the UAE and Saudi Arabia corridors.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={`tel:${contactInfo.phone}`}
                    className="btn-lime text-xs px-5 py-3 shadow-md"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Call Hotline</span>
                  </a>
                  <a
                    href={`https://wa.me/${company.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-3 rounded-full bg-white/10 text-white border border-white/20 hover:bg-white/20 text-xs font-bold transition-all flex items-center gap-2"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT: Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-[2.25rem] border border-[#25D366]/30 bg-white p-12 text-center flex flex-col items-center justify-center min-h-96">
                <div className="h-20 w-20 rounded-full bg-lime-50 border border-lime-200 flex items-center justify-center text-[#25D366] mb-5">
                  <CheckCircle2 className="h-10 w-10" />
                </div>
                <h3 className="text-2xl font-extrabold text-[#0F172A] mb-3">Inquiry Sent via WhatsApp!</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6 max-w-sm font-normal">
                  Your freight details have been formatted and loaded into WhatsApp. Our dispatch coordinator will reply immediately.
                </p>
                <button
                  type="button"
                  onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", subject: "", message: "" }); }}
                  className="btn-dark text-xs px-6 py-3 shadow-sm"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <div className="rounded-[2.25rem] border border-slate-200 bg-white p-8 sm:p-10">
                <span className="badge-lime text-[10px] mb-2.5">Direct Dispatch Request</span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] mb-2">Send Us an Inquiry</h3>
                <p className="text-xs sm:text-sm text-slate-500 mb-7 font-normal">
                  Fill in your freight details below and our team will review and reply within 10 minutes.
                </p>
                
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#0F172A] mb-1.5">
                        Full Name <span className="text-[#65A30D]">*</span>
                      </label>
                      <input
                        value={form.name}
                        onChange={update("name")}
                        className={`w-full px-4 py-3.5 rounded-2xl bg-[#F8FAFC] border ${
                          errors.name ? "border-red-400" : "border-slate-200"
                        } text-xs sm:text-sm text-[#0F172A] focus:outline-none focus:bg-white focus:border-[#84CC16] focus:ring-2 focus:ring-[#84CC16]/20 transition-all`}
                        placeholder="Your full name"
                      />
                      {errors.name && <p className="text-[11px] text-red-500 mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0F172A] mb-1.5">
                        Phone / WhatsApp <span className="text-[#65A30D]">*</span>
                      </label>
                      <input
                        value={form.phone}
                        onChange={update("phone")}
                        className={`w-full px-4 py-3.5 rounded-2xl bg-[#F8FAFC] border ${
                          errors.phone ? "border-red-400" : "border-slate-200"
                        } text-xs sm:text-sm text-[#0F172A] focus:outline-none focus:bg-white focus:border-[#84CC16] focus:ring-2 focus:ring-[#84CC16]/20 transition-all`}
                        placeholder="+968 ..."
                      />
                      {errors.phone && <p className="text-[11px] text-red-500 mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0F172A] mb-1.5">
                      Email Address <span className="text-slate-400 font-normal text-[11px]">(optional)</span>
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={update("email")}
                      className={`w-full px-4 py-3.5 rounded-2xl bg-[#F8FAFC] border ${
                        errors.email ? "border-red-400" : "border-slate-200"
                      } text-xs sm:text-sm text-[#0F172A] focus:outline-none focus:bg-white focus:border-[#84CC16] focus:ring-2 focus:ring-[#84CC16]/20 transition-all`}
                      placeholder="your.email@company.com"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0F172A] mb-1.5">Shipment Subject</label>
                    <input
                      value={form.subject}
                      onChange={update("subject")}
                      className="w-full px-4 py-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200 text-xs sm:text-sm text-[#0F172A] focus:outline-none focus:bg-white focus:border-[#84CC16] focus:ring-2 focus:ring-[#84CC16]/20 transition-all"
                      placeholder="e.g. 40ft Trailer Quote from Sohar to Riyadh"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0F172A] mb-1.5">
                      Freight Description & Details <span className="text-[#65A30D]">*</span>
                    </label>
                    <textarea
                      rows={4}
                      value={form.message}
                      onChange={update("message")}
                      className={`w-full px-4 py-3.5 rounded-2xl bg-[#F8FAFC] border ${
                        errors.message ? "border-red-400" : "border-slate-200"
                      } text-xs sm:text-sm text-[#0F172A] focus:outline-none focus:bg-white focus:border-[#84CC16] focus:ring-2 focus:ring-[#84CC16]/20 resize-none transition-all`}
                      placeholder="Tell us about cargo type, estimated tonnage, pickup origin, and delivery destination..."
                    />
                    {errors.message && <p className="text-[11px] text-red-500 mt-1">{errors.message}</p>}
                  </div>

                  <button type="submit" className="btn-lime w-full justify-center shadow-lg py-4 text-xs sm:text-sm">
                    <Send className="h-4 w-4" />
                    <span>Send Inquiry via WhatsApp</span>
                  </button>
                  <p className="text-[11px] text-center text-slate-400">
                    Clicking send will format your inquiry and open WhatsApp directly.
                  </p>
                </form>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* MAP & DIRECT CHANNELS SECTION */}
      <section id="map" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-8 lg:grid-cols-2 items-stretch">
          
          {/* Map Card */}
          <div className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-7 shadow-sm flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-4 flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#84CC16]" />
                <span>Operating Depot Location</span>
              </p>
              <div className="overflow-hidden rounded-2xl border border-slate-200">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3593.0!2d56.7!3d24.35!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDIxJzAwLjAiTiA1NsKwNDInMDAuMCJF!5e0!3m2!1sen!2som!4v1600000000000"
                  width="100%"
                  height="260"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Gujjar Transport Sohar Oman"
                  className="w-full"
                />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#4D7C0F] shrink-0" />
              <p className="text-xs sm:text-sm font-semibold text-[#0F172A]">{contactInfo.address}</p>
            </div>
          </div>

          {/* Quick Direct Cards */}
          <div className="space-y-4 flex flex-col justify-between">
            <span className="badge-lime text-xs mb-1">Direct Contact Channels</span>
            
            <a
              href={`tel:${contactInfo.phone}`}
              className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-5 flex items-center gap-4 group hover:border-[#84CC16] hover:bg-white transition-all shadow-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white border border-slate-200 text-[#4D7C0F] group-hover:scale-105 transition-transform">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#0F172A] group-hover:text-[#4D7C0F] transition-colors">{contactInfo.phone}</p>
                <p className="text-xs text-slate-500">Direct phone desk — Available 8:00 AM to 8:00 PM</p>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#4D7C0F] ml-auto transition-colors" />
            </a>

            <a
              href={`https://wa.me/${company.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-5 flex items-center gap-4 group hover:border-[#25D366] hover:bg-white transition-all shadow-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#25D366]/10 text-[#25D366] group-hover:scale-105 transition-transform">
                <MessageSquare className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#0F172A]">WhatsApp — Instant Live Dispatch</p>
                <p className="text-xs text-slate-500">Average response: under 10 minutes</p>
              </div>
              <ArrowRight className="h-4 w-4 text-[#25D366] ml-auto" />
            </a>

            <a
              href={`mailto:${contactInfo.email}`}
              className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-5 flex items-center gap-4 group hover:border-[#84CC16] hover:bg-white transition-all shadow-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white border border-slate-200 text-[#4D7C0F] group-hover:scale-105 transition-transform">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#0F172A]">{contactInfo.email}</p>
                <p className="text-xs text-slate-500">For freight RFPs and customs documentation</p>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#4D7C0F] ml-auto transition-colors" />
            </a>
          </div>

        </div>
      </section>
    </div>
  );
}
