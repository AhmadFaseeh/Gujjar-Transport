import { PageHero } from "@/components/common/page-hero";
import { PageSection } from "@/components/common/page-section";
import { Button } from "@/components/ui/button";

const services = [
  {
    title: "Full Truck Load",
    description: "Dedicated truck capacity for large consignments and priority movements across the Gulf.",
    benefits: ["Direct delivery", "Flexible scheduling", "Secure handling"],
    icon: "🚛",
  },
  {
    title: "Less Than Truck Load",
    description: "Cost-effective consolidation for smaller loads with dependable transit timelines.",
    benefits: ["Shared freight efficiency", "Flexible volume", "Regional coverage"],
    icon: "📦",
  },
  {
    title: "Cross Border GCC Transport",
    description: "Specialized freight movement between Oman, the UAE, Saudi Arabia, Qatar, Bahrain, and Kuwait.",
    benefits: ["Border coordination", "Customs support", "Route planning"],
    icon: "🌍",
  },
  {
    title: "Temperature Controlled Logistics",
    description: "Sensitive cargo handled with controlled conditions and careful monitoring.",
    benefits: ["Climate control", "Real-time oversight", "Premium handling"],
    icon: "❄️",
  },
  {
    title: "Heavy Equipment Transport",
    description: "Specialized moving solutions for industrial equipment and oversized cargo.",
    benefits: ["Heavy-duty vehicles", "Safe loading", "Project support"],
    icon: "🏗️",
  },
  {
    title: "Express Cargo",
    description: "Urgent transport designed for time-sensitive deliveries and fast responses.",
    benefits: ["Rapid dispatch", "Priority handling", "Live communication"],
    icon: "⚡",
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-[#f8f6ef]">
      <PageHero
        eyebrow="Services"
        title="Flexible transport services for every cargo need."
        description="Our service portfolio is built for commercial, industrial, and cross-border freight movements across the GCC."
      >
        <Button href="/quote" className="bg-[#f0d68b] text-[#10231b] hover:bg-[#f6df9b]">
          Request a Custom Solution
        </Button>
      </PageHero>

      <PageSection eyebrow="Our Services" title="Professional logistics support with premium execution." description="Each service is tailored to support efficiency, safety, and transparent communication.">
        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className="rounded-[1.5rem] border border-[#10231b]/10 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(16,35,27,0.12)]">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f5efe0] text-2xl text-[#b08a2d]">
                <span aria-hidden="true">{service.icon}</span>
              </div>
              <h3 className="text-xl font-semibold text-[#10231b]">{service.title}</h3>
              <p className="mt-3 text-base leading-7 text-[#4b5d56]">{service.description}</p>
              <ul className="mt-5 space-y-2 text-sm text-[#4b5d56]">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-2">
                    <span className="text-[#b08a2d]">•</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Button href="/quote" variant="secondary" className="w-full justify-center">
                  Get Quote
                </Button>
              </div>
            </article>
          ))}
        </div>
      </PageSection>
    </div>
  );
}
