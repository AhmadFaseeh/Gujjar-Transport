import type { ReactNode } from "react";
import { ShieldCheck, Truck, MapPin, CheckCircle2 } from "lucide-react";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
  image?: string;
  badgeText?: string;
  stats?: { label: string; value: string };
};

export function PageHero({
  title,
  description,
  children,
  image = "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1000&q=85",
  badgeText = "100% Road Freight",
  stats = { label: "GCC Countries Covered", value: "6 Nations" },
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-white to-[#F1F5F9] text-[#0F172A] border-b border-slate-200">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7">

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight mb-5 leading-[1.18]">
              {title}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-slate-600 max-w-2xl mb-8 font-normal">
              {description}
            </p>

            {children && (
              <div className="flex flex-wrap items-center gap-3.5 mb-8">
                {children}
              </div>
            )}

            {/* Quick Feature Badges */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-6 border-t border-slate-200/80 text-xs text-slate-600 font-medium">
              <div className="flex items-center gap-1.5 text-[#0F172A] font-bold">
                <CheckCircle2 className="h-4 w-4 text-[#84CC16]" />
                <span>Direct GCC Road Corridors</span>
              </div>
              <div className="flex items-center gap-1.5 text-[#0F172A] font-bold">
                <ShieldCheck className="h-4 w-4 text-[#0284C7]" />
                <span>Customs Pre-Clearance</span>
              </div>
              <div className="flex items-center gap-1.5 text-[#0F172A] font-bold">
                <MapPin className="h-4 w-4 text-[#4D7C0F]" />
                <span>Sohar, Oman HQ</span>
              </div>
            </div>
          </div>

          {/* Right Image Feature Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-[2.25rem] overflow-hidden shadow-2xl border border-slate-200/90 h-[320px] sm:h-[380px] group bg-slate-100">
              {/* Real Background Image with Hover Zoom */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                style={{ backgroundImage: `url('${image}')` }}
              />
              
              {/* Subtle Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#070D1E]/85 via-[#070D1E]/30 to-transparent" />

              {/* Floating Top Badge */}
              <div className="absolute top-4 left-4 z-10">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0F172A]/85 backdrop-blur-md border border-white/20 text-[11px] font-bold text-[#84CC16] shadow-md">
                  <Truck className="h-3.5 w-3.5" />
                  {badgeText}
                </span>
              </div>

              {/* Floating Bottom Stats Banner */}
              <div className="absolute bottom-4 left-4 right-4 z-10 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-white/50 shadow-xl flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500">
                    {stats.label}
                  </p>
                  <p className="text-base font-black text-[#0F172A] leading-tight">
                    {stats.value}
                  </p>
                </div>
                <div className="h-9 w-9 rounded-xl bg-lime-50 border border-lime-200 flex items-center justify-center text-[#4D7C0F]">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
