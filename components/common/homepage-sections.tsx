import Link from "next/link";

import { FaqAccordion } from "@/components/common/faq-accordion";
import { GalleryPreview } from "@/components/common/gallery-preview";
import { Testimonials } from "@/components/common/testimonials";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { MetricCard } from "@/components/common/metric-card";
import { PremiumCard } from "@/components/common/premium-card";
import { SectionHeading } from "@/components/common/section-heading";

const stats = [
  { value: "10+", label: "Years Experience", icon: "⏱" },
  { value: "5000+", label: "Deliveries", icon: "🚚" },
  { value: "1000+", label: "Happy Clients", icon: "🤝" },
  { value: "6", label: "GCC Countries", icon: "🌍" },
];

const features = [
  {
    title: "On-Time Delivery",
    description: "Reliable scheduling and disciplined operations keep cargo moving as planned.",
    icon: "⏰",
  },
  {
    title: "Secure Transportation",
    description: "Careful handling, sealed loads, and verified routes protect every shipment.",
    icon: "🔐",
  },
  {
    title: "GPS Tracking",
    description: "Live fleet visibility gives clients confidence at every transit milestone.",
    icon: "📍",
  },
  {
    title: "Experienced Drivers",
    description: "Skilled professionals understand regional roads, customs, and time-sensitive delivery needs.",
    icon: "👨‍🔧",
  },
  {
    title: "24/7 Customer Support",
    description: "Round-the-clock coordination ensures quick response for urgent or complex movements.",
    icon: "☎️",
  },
  {
    title: "GCC Cross-Border Expertise",
    description: "Deep regional knowledge helps simplify documentation and border transitions.",
    icon: "🛣️",
  },
];

const services = [
  {
    title: "Full Truck Load (FTL)",
    description: "Dedicated truck capacity for large, high-priority shipments across the Gulf.",
    icon: "🚛",
    href: "/services",
  },
  {
    title: "Less Than Truck Load (LTL)",
    description: "Flexible consolidation solutions for smaller consignments with dependable delivery windows.",
    icon: "📦",
    href: "/services",
  },
  {
    title: "Temperature-Controlled Transport",
    description: "Climate-sensitive freight handled with precision and temperature monitoring.",
    icon: "❄️",
    href: "/services",
  },
  {
    title: "Heavy Equipment Transport",
    description: "Specialized transport planning for construction and industrial cargo.",
    icon: "🏗️",
    href: "/services",
  },
  {
    title: "Express Delivery",
    description: "Fast-track movement built for urgent shipments and time-sensitive business needs.",
    icon: "⚡",
    href: "/services",
  },
  {
    title: "Cross-Border GCC Logistics",
    description: "Seamless regional freight coordination between GCC markets and key hubs.",
    icon: "🌐",
    href: "/services",
  },
];

const fleet = [
  {
    name: "Pickup",
    description: "Ideal for fast local dispatches and smaller cargo transfers.",
    capacity: "Capacity: 1-2 Ton",
    href: "/fleet",
  },
  {
    name: "1 Ton Truck",
    description: "Compact and efficient for urban deliveries and last-mile operations.",
    capacity: "Capacity: 1 Ton",
    href: "/fleet",
  },
  {
    name: "3 Ton Truck",
    description: "Reliable for regional transport and business cargo within the Gulf.",
    capacity: "Capacity: 3 Ton",
    href: "/fleet",
  },
  {
    name: "10 Ton Truck",
    description: "Built for heavier freight and commercial distribution loads.",
    capacity: "Capacity: 10 Ton",
    href: "/fleet",
  },
  {
    name: "Trailer",
    description: "High-capacity hauling for longer routes and palletized freight.",
    capacity: "Capacity: 20+ Ton",
    href: "/fleet",
  },
  {
    name: "Low Bed Trailer",
    description: "Specialized for heavy equipment and oversized industrial cargo.",
    capacity: "Capacity: Heavy Equipment",
    href: "/fleet",
  },
];

const coverageCountries = ["UAE", "Saudi Arabia", "Oman", "Qatar", "Bahrain", "Kuwait"];

export function HomepageSections() {
  return (
    <div className="bg-[#f8f6ef]">
      <section id="about" className="border-b border-[#10231b]/10 bg-white/70">
        <Container className="grid gap-10 py-20 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="rounded-[2rem] border border-[#10231b]/10 bg-[#f5efe0] p-6 sm:p-8">
            <div className="flex h-72 items-center justify-center rounded-[1.5rem] border border-[#10231b]/10 bg-[radial-gradient(circle_at_top_left,_rgba(176,138,45,0.25),_transparent_45%),linear-gradient(135deg,_#10231b_0%,_#163426_100%)] text-center shadow-inner">
              <div className="max-w-xs rounded-[1.25rem] border border-white/20 bg-white/10 px-6 py-8 backdrop-blur-sm">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#f0d68b]">
                  Trusted Logistics
                </p>
                <p className="mt-3 text-xl font-semibold text-white">
                  Premium freight movement across the GCC with precision and care.
                </p>
              </div>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="Company Introduction"
              title="Premium transportation built around reliability and regional expertise."
              description="Gujjar Transport delivers dependable logistics solutions for businesses that need seamless movement across the Gulf. From customs coordination to last-mile operations, our team combines experience, discipline, and modern fleet support to provide a premium service experience."
            />
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#4b5d56]">
              Our cross-border GCC expertise helps clients move cargo confidently through complex routes, changing regulations, and demanding delivery schedules.
            </p>
            <div className="mt-8">
              <Button href="/about" variant="primary">
                Learn More
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-[#10231b]/10 bg-[#faf7ee]">
        <Container className="py-20">
          <SectionHeading
            eyebrow="Company Statistics"
            title="A track record of dependable performance."
            description="Our growth is built on punctual deliveries, trusted partnerships, and consistent Gulf-wide operations."
            align="center"
            className="mx-auto"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <MetricCard key={stat.label} value={stat.value} label={stat.label} icon={stat.icon} />
            ))}
          </div>
        </Container>
      </section>

      <section id="services" className="border-b border-[#10231b]/10 bg-white">
        <Container className="py-20">
          <SectionHeading
            eyebrow="Why Choose Gujjar Transport"
            title="Luxury logistics support designed for modern business operations."
            description="Every shipment is managed with the professionalism, responsiveness, and regional awareness your supply chain deserves."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {features.map((feature) => (
              <PremiumCard key={feature.title} icon={feature.icon} title={feature.title} description={feature.description} />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-[#10231b]/10 bg-[#faf7ee]">
        <Container className="py-20">
          <SectionHeading
            eyebrow="Services Preview"
            title="Flexible solutions for every freight demand."
            description="From dedicated truckload routes to specialized transport, our services are built for speed, safety, and precision."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <PremiumCard
                key={service.title}
                icon={service.icon}
                title={service.title}
                description={service.description}
                actionLabel="Learn More"
                actionHref={service.href}
              />
            ))}
          </div>
        </Container>
      </section>

      <section id="fleet" className="border-b border-[#10231b]/10 bg-white">
        <Container className="py-20">
          <SectionHeading
            eyebrow="Fleet Preview"
            title="A premium fleet ready for regional and cross-border operations."
            description="From compact pickups to heavy-duty trailers, we maintain vehicles suited for a wide range of commercial transport needs."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {fleet.map((vehicle) => (
              <article key={vehicle.name} className="overflow-hidden rounded-[1.5rem] border border-[#10231b]/10 bg-[#fffdfa] shadow-sm transition-transform duration-300 hover:-translate-y-1">
                <div className="flex h-44 items-center justify-center border-b border-[#10231b]/10 bg-[linear-gradient(135deg,_#10231b_0%,_#163426_100%)]">
                  <div className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white">
                    Premium Vehicle
                  </div>
                </div>
                <div className="p-7">
                  <h3 className="text-xl font-semibold text-[#10231b]">{vehicle.name}</h3>
                  <p className="mt-3 text-base leading-7 text-[#4b5d56]">{vehicle.description}</p>
                  <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#b08a2d]">
                    {vehicle.capacity}
                  </p>
                  <div className="mt-6">
                    <Button href={vehicle.href} variant="secondary" className="w-full justify-center">
                      View Fleet
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-[#10231b]/10 bg-[#faf7ee]">
        <Container className="py-20">
          <SectionHeading
            eyebrow="GCC Coverage"
            title="Connecting key markets across the Gulf."
            description="We support cross-border logistics with dependable planning, trusted routes, and professional execution across the region."
            align="center"
            className="mx-auto"
          />
          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {coverageCountries.map((country, index) => (
              <div key={country} className="rounded-[1.25rem] border border-[#10231b]/10 bg-white p-6 text-center shadow-sm">
                <p className="text-lg font-semibold text-[#10231b]">{country}</p>
                <p className="mt-2 text-sm text-[#4b5d56]">
                  {index === 0 ? "Regional hub" : "Cross-border access"}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="contact" className="bg-[#0f1915] py-20 text-white">
        <Container className="rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,_rgba(176,138,45,0.18),_rgba(16,35,27,0.95))] p-8 sm:p-10 lg:p-14">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#f0d68b]">
              Call To Action
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Ready to Move Your Cargo Across the GCC?
            </h2>
            <p className="mt-5 text-lg leading-8 text-white/75">
              Let our team coordinate your next shipment with premium service, regional expertise, and dependable execution.
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#quote" className="w-full bg-[#f0d68b] text-[#10231b] hover:bg-[#f6df9b] sm:w-auto">
              Request Quote
            </Button>
            <Button href="/contact" variant="secondary" className="w-full border-white/20 bg-white/10 text-white hover:border-[#f0d68b] hover:text-[#f0d68b] sm:w-auto">
              Contact Us
            </Button>
            <Button href="https://wa.me/971501234567" variant="secondary" className="w-full border-white/20 bg-white/10 text-white hover:border-[#f0d68b] hover:text-[#f0d68b] sm:w-auto">
              WhatsApp
            </Button>
          </div>
        </Container>
      </section>

      <GalleryPreview />
      <Testimonials />
      <FaqAccordion />
    </div>
  );
}
