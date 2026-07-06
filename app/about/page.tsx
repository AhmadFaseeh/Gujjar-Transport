import Link from "next/link";

import { PageHero } from "@/components/common/page-hero";
import { PageSection } from "@/components/common/page-section";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { company } from "@/lib/constants";

const values = [
  "Reliability", 
  "Transparency", 
  "Customer-Centricity", 
  "Operational Excellence",
];

const timeline = [
  { year: "2014", title: "Company founded", description: "Established to deliver premium regional transport services across the Gulf." },
  { year: "2018", title: "Expanded fleet", description: "Scaled operations to support heavier commercial loads and cross-border movement." },
  { year: "2022", title: "GCC coverage strengthened", description: "Extended service capabilities across major Gulf trade corridors." },
  { year: "2025", title: "Premium logistics hub", description: "Continued investment in modern fleet operations and customer support." },
];

export default function AboutPage() {
  return (
    <div className="bg-[#f8f6ef]">
      <PageHero
        eyebrow="About Us"
        title="Premium logistics with regional depth and dependable execution."
        description={`${company.name} is a trusted transport partner serving businesses across the GCC with modern fleet operations, experienced teams, and a customer-first approach.`}
      >
        <Button href="/contact" className="bg-[#f0d68b] text-[#10231b] hover:bg-[#f6df9b]">
          Contact Our Team
        </Button>
      </PageHero>

      <PageSection eyebrow="Company Introduction" title="A professional logistics partner rooted in service and performance." description="We support companies moving goods across Oman, the UAE, Saudi Arabia, Qatar, Bahrain, and Kuwait with disciplined planning and reliable delivery standards.">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="rounded-[2rem] border border-[#10231b]/10 bg-[#faf7ee] p-8">
            <p className="text-lg leading-8 text-[#4b5d56]">
              Gujjar Transport combines decades of practical experience with a modern approach to freight movement. Our team is focused on making every shipment efficient, secure, and precisely coordinated from origin to destination.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.25rem] border border-[#10231b]/10 bg-white p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b08a2d]">Mission</p>
                <p className="mt-3 text-base leading-7 text-[#4b5d56]">To deliver dependable logistics solutions that support business growth across the GCC.</p>
              </div>
              <div className="rounded-[1.25rem] border border-[#10231b]/10 bg-white p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b08a2d]">Vision</p>
                <p className="mt-3 text-base leading-7 text-[#4b5d56]">To be the preferred premium transport partner for regional commerce and industrial movement.</p>
              </div>
            </div>
          </div>
          <div className="rounded-[2rem] border border-[#10231b]/10 bg-[linear-gradient(135deg,_#10231b_0%,_#163426_100%)] p-8 text-white shadow-[0_20px_45px_rgba(16,35,27,0.16)]">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#f0d68b]">Experience</p>
            <p className="mt-4 text-4xl font-semibold">10+ Years</p>
            <p className="mt-4 text-lg leading-8 text-white/80">Serving key logistics corridors with professional fleet management and end-to-end coordination.</p>
          </div>
        </div>
      </PageSection>

      <PageSection eyebrow="Mission & Vision" title="Built around service, integrity, and regional reliability." description="Our values guide every shipment and every client interaction.">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[1.5rem] border border-[#10231b]/10 bg-[#faf7ee] p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#b08a2d]">Mission</p>
            <p className="mt-4 text-lg leading-8 text-[#4b5d56]">To provide safe, timely, and transparent transport services that help businesses move with confidence.</p>
          </div>
          <div className="rounded-[1.5rem] border border-[#10231b]/10 bg-[#faf7ee] p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#b08a2d]">Vision</p>
            <p className="mt-4 text-lg leading-8 text-[#4b5d56]">To become a benchmark in premium Gulf logistics through innovative operations and long-term partnerships.</p>
          </div>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {values.map((value) => (
            <div key={value} className="rounded-[1.25rem] border border-[#10231b]/10 bg-white p-5 text-center text-lg font-semibold text-[#10231b] shadow-sm">
              {value}
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection eyebrow="Timeline" title="A steady growth story in regional logistics." description="Our journey reflects a clear focus on quality, scale, and dependable service.">
        <div className="grid gap-6 lg:grid-cols-2">
          {timeline.map((item) => (
            <div key={item.year} className="rounded-[1.5rem] border border-[#10231b]/10 bg-[#fffdfa] p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#b08a2d]">{item.year}</p>
              <h3 className="mt-3 text-xl font-semibold text-[#10231b]">{item.title}</h3>
              <p className="mt-3 text-base leading-7 text-[#4b5d56]">{item.description}</p>
            </div>
          ))}
        </div>
      </PageSection>

      <section className="bg-[#0f1915] py-20 text-white">
        <Container className="rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,_rgba(176,138,45,0.18),_rgba(16,35,27,0.95))] p-8 sm:p-10 lg:p-14">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#f0d68b]">Ready to Work With Us?</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Let&apos;s discuss your transport needs across the Gulf.</h2>
            <p className="mt-5 text-lg leading-8 text-white/75">From single shipments to recurring regional freight programs, we are ready to support your next move.</p>
          </div>
          <div className="mt-8">
            <Button href="/quote" className="bg-[#f0d68b] text-[#10231b] hover:bg-[#f6df9b]">
              Request a Quote
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
