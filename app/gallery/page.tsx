import { PageHero } from "@/components/common/page-hero";
import { PageSection } from "@/components/common/page-section";
import { Button } from "@/components/ui/button";

const galleryItems = [
  { title: "Fleet Operations", description: "Premium transport-ready vehicles for regional movement." },
  { title: "Cross-Border Logistics", description: "Coordinated delivery across GCC trade routes." },
  { title: "Heavy Cargo Handling", description: "Specialized planning for industrial transport." },
  { title: "Temperature-Controlled Freight", description: "Carefully managed climate-sensitive goods." },
  { title: "Express Dispatch", description: "Fast-paced cargo movement with live coordination." },
  { title: "Warehouse Support", description: "Integrated handling from loading to delivery." },
];

export default function GalleryPage() {
  return (
    <div className="bg-[#f8f6ef]">
      <PageHero
        eyebrow="Gallery"
        title="A premium look at our logistics operations."
        description="Explore a curated preview of the fleet, cargo handling, and regional transport work that powers our service delivery."
      >
        <Button href="/quote" className="bg-[#f0d68b] text-[#10231b] hover:bg-[#f6df9b]">
          Request a Visit
        </Button>
      </PageHero>

      <PageSection eyebrow="Transport Gallery" title="Premium logistics visuals for our professional fleet and operations." description="These placeholders can later be replaced with real photography and branded content.">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {galleryItems.map((item) => (
            <article key={item.title} className="group overflow-hidden rounded-[1.5rem] border border-[#10231b]/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(16,35,27,0.12)]">
              <div className="h-52 overflow-hidden bg-[linear-gradient(135deg,_#10231b_0%,_#163426_100%)]">
                <div className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_top_left,_rgba(176,138,45,0.28),_transparent_35%)] transition duration-500 group-hover:scale-105">
                  <div className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium uppercase tracking-[0.2em] text-white">
                    Placeholder Image
                  </div>
                </div>
              </div>
              <div className="p-7">
                <h3 className="text-xl font-semibold text-[#10231b]">{item.title}</h3>
                <p className="mt-3 text-base leading-7 text-[#4b5d56]">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </PageSection>
    </div>
  );
}
