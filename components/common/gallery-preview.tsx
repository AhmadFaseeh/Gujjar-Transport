import Link from "next/link";
import { ArrowRight, ZoomIn } from "lucide-react";

const galleryItems = [
  {
    title: "Cross-Border Trailer Dispatch",
    description: "Modern heavy fleet coordination across GCC corridors.",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80",
    category: "Fleet Logistics",
  },
  {
    title: "Sohar Hub Loading & Freight",
    description: "Daily staging and documentation coordination in Oman.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
    category: "Hub Operations",
  },
  {
    title: "Heavy Equipment Lowbed Hauling",
    description: "Specialized multi-axle transport for industrial machinery.",
    image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=800&q=80",
    category: "Heavy Cargo",
  },
  {
    title: "Cold Chain Reefer Transport",
    description: "Continuous IoT temperature-monitored fleet delivery.",
    image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=800&q=80",
    category: "Reefer Logistics",
  },
  {
    title: "GCC Border Crossing Transit",
    description: "Swift clearance and verified transit routes.",
    image: "https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?auto=format&fit=crop&w=800&q=80",
    category: "Border Transit",
  },
  {
    title: "Dedicated Express Delivery",
    description: "Direct non-stop delivery for time-critical cargo.",
    image: "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&w=800&q=80",
    category: "Express Transit",
  },
];

export function GalleryPreview() {
  return (
    <section className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-[#0284C7] mb-2 block">
              OPERATIONS GALLERY
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-[#0F172A] tracking-tight uppercase">
              A CLOSER LOOK AT OUR GCC FLEET OPERATIONS
            </h2>
          </div>
          <Link href="/gallery" className="btn-dark text-xs shrink-0">
            VIEW FULL GALLERY
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item) => (
            <Link
              key={item.title}
              href="/gallery"
              className="rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 group"
            >
              <div className="h-56 relative overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url('${item.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070D1E] via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                
                <div className="absolute top-4 left-4">
                  <span className="badge-dark text-[10px] backdrop-blur-md">
                    {item.category}
                  </span>
                </div>

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#84CC16] text-[#070D1E] shadow-xl">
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
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
