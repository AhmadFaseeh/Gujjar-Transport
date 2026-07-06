import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/common/section-heading";

const galleryItems = [
  { title: "Regional Fleet Dispatch", description: "Modern fleet coordination in motion." },
  { title: "Cross-Border Load Planning", description: "Premium routing for GCC movement." },
  { title: "Heavy Equipment Hauling", description: "Specialized transport with care." },
  { title: "Warehouse Coordination", description: "Tailored logistics support." },
  { title: "Cold Chain Delivery", description: "Temperature-controlled freight." },
  { title: "Express Transport", description: "Fast-moving supply chain operations." },
];

export function GalleryPreview() {
  return (
    <section className="border-b border-[#10231b]/10 bg-[#faf7ee]">
      <Container className="py-20">
        <SectionHeading
          eyebrow="Gallery Preview"
          title="A closer look at premium logistics operations."
          description="Our fleet, planning, and delivery operations are designed for business environments that value professionalism and punctuality."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {galleryItems.map((item) => (
            <article key={item.title} className="group overflow-hidden rounded-[1.6rem] border border-[#10231b]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(16,35,27,0.12)]">
              <div className="h-48 overflow-hidden bg-[linear-gradient(135deg,_#10231b_0%,_#163426_100%)]">
                <div className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_top_left,_rgba(176,138,45,0.28),_transparent_40%)] transition duration-500 group-hover:scale-105">
                  <div className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium uppercase tracking-[0.2em] text-white">
                    Transport Preview
                  </div>
                </div>
              </div>
              <div className="p-7">
                <h3 className="text-xl font-semibold text-[#10231b]">{item.title}</h3>
                <p className="mt-3 text-base leading-7 text-[#4b5d56]">{item.description}</p>
                <div className="mt-6">
                  <Link
                    href="/gallery"
                    className="inline-flex items-center rounded-full border border-[#10231b]/10 px-4 py-2 text-sm font-semibold text-[#10231b] transition hover:border-[#b08a2d] hover:text-[#b08a2d]"
                  >
                    View Full Gallery
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
