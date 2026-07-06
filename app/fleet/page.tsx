import { PageHero } from "@/components/common/page-hero";
import { PageSection } from "@/components/common/page-section";
import { Button } from "@/components/ui/button";

const fleet = [
  { name: "Pickup", capacity: "Capacity: 1-2 Ton", description: "Ideal for compact deliveries and quick city transfers.", icon: "🚐" },
  { name: "1 Ton", capacity: "Capacity: 1 Ton", description: "Efficient for small loads and urban transport requirements.", icon: "🚚" },
  { name: "3 Ton", capacity: "Capacity: 3 Ton", description: "Reliable for commercial cargo and frequent cross-city routes.", icon: "🚛" },
  { name: "7 Ton", capacity: "Capacity: 7 Ton", description: "Built for medium-scale cargo and regional distribution needs.", icon: "🚛" },
  { name: "10 Ton", capacity: "Capacity: 10 Ton", description: "Suitable for heavier freight and industrial deliveries.", icon: "🚚" },
  { name: "Trailer", capacity: "Capacity: 20+ Ton", description: "High-capacity transport for palletized and long-haul freight.", icon: "🛻" },
  { name: "Low Bed Trailer", capacity: "Capacity: Heavy Equipment", description: "Specialized equipment transport for oversized and industrial cargo.", icon: "🏗️" },
];

export default function FleetPage() {
  return (
    <div className="bg-[#f8f6ef]">
      <PageHero
        eyebrow="Fleet"
        title="A dependable fleet for every route and load size."
        description="From compact pickups to heavy-duty trailers, our fleet is selected for performance, safety, and regional readiness."
      >
        <Button href="/quote" className="bg-[#f0d68b] text-[#10231b] hover:bg-[#f6df9b]">
          Book Your Vehicle
        </Button>
      </PageHero>

      <PageSection eyebrow="Fleet Showcase" title="Premium vehicles ready for regional and cross-border movement." description="Each vehicle is maintained to support commercial reliability and premium service standards.">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {fleet.map((vehicle) => (
            <article key={vehicle.name} className="overflow-hidden rounded-[1.5rem] border border-[#10231b]/10 bg-[#fffdfa] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(16,35,27,0.12)]">
              <div className="flex h-44 items-center justify-center border-b border-[#10231b]/10 bg-[linear-gradient(135deg,_#10231b_0%,_#163426_100%)]">
                <div className="rounded-full border border-white/20 bg-white/10 px-5 py-3 text-3xl text-white">
                  {vehicle.icon}
                </div>
              </div>
              <div className="p-7">
                <h3 className="text-xl font-semibold text-[#10231b]">{vehicle.name}</h3>
                <p className="mt-3 text-base leading-7 text-[#4b5d56]">{vehicle.description}</p>
                <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#b08a2d]">{vehicle.capacity}</p>
                <div className="mt-6">
                  <Button href="/quote" variant="secondary" className="w-full justify-center">
                    Book Now
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </PageSection>
    </div>
  );
}
