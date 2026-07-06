import { PageHero } from "@/components/common/page-hero";
import { PageSection } from "@/components/common/page-section";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { company, contactInfo } from "@/lib/constants";

const businessHours = [
  { day: "Monday - Friday", hours: "8:00 AM - 8:00 PM" },
  { day: "Saturday", hours: "8:00 AM - 4:00 PM" },
  { day: "Sunday", hours: "24/7 Support Available" },
];

export default function ContactPage() {
  return (
    <div className="bg-[#f8f6ef]">
      <PageHero
        eyebrow="Contact"
        title="Let’s discuss your next logistics move."
        description="Reach out to our team for quotations, fleet booking, or support for your regional freight operations."
      >
        <Button href="/quote" className="bg-[#f0d68b] text-[#10231b] hover:bg-[#f6df9b]">
          Request a Quote
        </Button>
      </PageHero>

      <PageSection eyebrow="Contact Details" title="Professional support for your cargo and fleet requirements." description="We are ready to assist with regional transport planning, urgent requests, and cross-border service coordination.">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <div className="rounded-[1.5rem] border border-[#10231b]/10 bg-[#faf7ee] p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#b08a2d]">Phone</p>
              <a href={`tel:${contactInfo.phone}`} className="mt-3 block text-lg font-semibold text-[#10231b]">{contactInfo.phone}</a>
            </div>
            <div className="rounded-[1.5rem] border border-[#10231b]/10 bg-[#faf7ee] p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#b08a2d]">Email</p>
              <a href={`mailto:${contactInfo.email}`} className="mt-3 block text-lg font-semibold text-[#10231b]">{contactInfo.email}</a>
            </div>
            <div className="rounded-[1.5rem] border border-[#10231b]/10 bg-[#faf7ee] p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#b08a2d]">Location</p>
              <p className="mt-3 text-lg font-semibold text-[#10231b]">{contactInfo.address}</p>
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-[#10231b]/10 bg-white p-8 shadow-sm">
            <form className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-medium text-[#10231b]">
                  Name
                  <input className="mt-2 w-full rounded-full border border-[#10231b]/10 bg-[#faf7ee] px-4 py-3 outline-none transition focus:border-[#b08a2d]" placeholder="Your name" />
                </label>
                <label className="text-sm font-medium text-[#10231b]">
                  Email
                  <input type="email" className="mt-2 w-full rounded-full border border-[#10231b]/10 bg-[#faf7ee] px-4 py-3 outline-none transition focus:border-[#b08a2d]" placeholder="Your email" />
                </label>
              </div>
              <label className="block text-sm font-medium text-[#10231b]">
                Subject
                <input className="mt-2 w-full rounded-full border border-[#10231b]/10 bg-[#faf7ee] px-4 py-3 outline-none transition focus:border-[#b08a2d]" placeholder="How can we help?" />
              </label>
              <label className="block text-sm font-medium text-[#10231b]">
                Message
                <textarea rows={5} className="mt-2 w-full rounded-[1.25rem] border border-[#10231b]/10 bg-[#faf7ee] px-4 py-3 outline-none transition focus:border-[#b08a2d]" placeholder="Tell us about your shipment or fleet needs." />
              </label>
              <Button type="button" variant="primary" className="w-full justify-center">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </PageSection>

      <section className="border-b border-[#10231b]/10 bg-[#faf7ee]">
        <Container className="grid gap-10 py-20 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[1.5rem] border border-[#10231b]/10 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#b08a2d]">Map</p>
            <div className="mt-6 flex h-64 items-center justify-center rounded-[1.25rem] border border-dashed border-[#10231b]/20 bg-[#faf7ee] text-center text-[#4b5d56]">
              <p className="max-w-sm text-lg">Google Maps placeholder for {company.name} in Sohar, Oman.</p>
            </div>
          </div>
          <div className="rounded-[1.5rem] border border-[#10231b]/10 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#b08a2d]">Business Hours</p>
            <div className="mt-6 space-y-4">
              {businessHours.map((hours) => (
                <div key={hours.day} className="flex items-center justify-between border-b border-[#10231b]/10 pb-3 last:border-b-0">
                  <span className="text-base font-medium text-[#10231b]">{hours.day}</span>
                  <span className="text-base text-[#4b5d56]">{hours.hours}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
