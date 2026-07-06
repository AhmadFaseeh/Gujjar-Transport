import { PageHero } from "@/components/common/page-hero";
import { PageSection } from "@/components/common/page-section";
import { Button } from "@/components/ui/button";
import { company } from "@/lib/constants";

export default function QuotePage() {
  return (
    <div className="bg-[#f8f6ef]">
      <PageHero
        eyebrow="Get a Quote"
        title="Request a tailored transportation quote."
        description={`Let ${company.name} prepare a competitive proposal for your next regional or cross-border shipment.`}
      >
        <Button href="/contact" className="bg-[#f0d68b] text-[#10231b] hover:bg-[#f6df9b]">
          Speak With Our Team
        </Button>
      </PageHero>

      <PageSection eyebrow="Quotation Request" title="Share your cargo details and we will respond with a concise proposal." description="Provide the essentials below so we can prepare the right transport solution for your needs.">
        <div className="mx-auto max-w-4xl rounded-[2rem] border border-[#10231b]/10 bg-white p-8 shadow-sm sm:p-10">
          <form className="grid gap-5 md:grid-cols-2">
            <label className="text-sm font-medium text-[#10231b]">
              Name
              <input className="mt-2 w-full rounded-full border border-[#10231b]/10 bg-[#faf7ee] px-4 py-3 outline-none transition focus:border-[#b08a2d]" placeholder="Your name" />
            </label>
            <label className="text-sm font-medium text-[#10231b]">
              Company
              <input className="mt-2 w-full rounded-full border border-[#10231b]/10 bg-[#faf7ee] px-4 py-3 outline-none transition focus:border-[#b08a2d]" placeholder="Company name" />
            </label>
            <label className="text-sm font-medium text-[#10231b]">
              Phone
              <input className="mt-2 w-full rounded-full border border-[#10231b]/10 bg-[#faf7ee] px-4 py-3 outline-none transition focus:border-[#b08a2d]" placeholder="Phone number" />
            </label>
            <label className="text-sm font-medium text-[#10231b]">
              Email
              <input type="email" className="mt-2 w-full rounded-full border border-[#10231b]/10 bg-[#faf7ee] px-4 py-3 outline-none transition focus:border-[#b08a2d]" placeholder="Email address" />
            </label>
            <label className="text-sm font-medium text-[#10231b]">
              Pickup Location
              <input className="mt-2 w-full rounded-full border border-[#10231b]/10 bg-[#faf7ee] px-4 py-3 outline-none transition focus:border-[#b08a2d]" placeholder="Origin" />
            </label>
            <label className="text-sm font-medium text-[#10231b]">
              Delivery Location
              <input className="mt-2 w-full rounded-full border border-[#10231b]/10 bg-[#faf7ee] px-4 py-3 outline-none transition focus:border-[#b08a2d]" placeholder="Destination" />
            </label>
            <label className="text-sm font-medium text-[#10231b]">
              Cargo Type
              <input className="mt-2 w-full rounded-full border border-[#10231b]/10 bg-[#faf7ee] px-4 py-3 outline-none transition focus:border-[#b08a2d]" placeholder="General cargo" />
            </label>
            <label className="text-sm font-medium text-[#10231b]">
              Vehicle Type
              <input className="mt-2 w-full rounded-full border border-[#10231b]/10 bg-[#faf7ee] px-4 py-3 outline-none transition focus:border-[#b08a2d]" placeholder="Pickup / Trailer" />
            </label>
            <label className="text-sm font-medium text-[#10231b]">
              Weight
              <input className="mt-2 w-full rounded-full border border-[#10231b]/10 bg-[#faf7ee] px-4 py-3 outline-none transition focus:border-[#b08a2d]" placeholder="e.g. 3.5 tons" />
            </label>
            <label className="text-sm font-medium text-[#10231b] md:col-span-2">
              Message
              <textarea rows={5} className="mt-2 w-full rounded-[1.25rem] border border-[#10231b]/10 bg-[#faf7ee] px-4 py-3 outline-none transition focus:border-[#b08a2d]" placeholder="Describe your freight requirements." />
            </label>
            <div className="md:col-span-2">
              <Button type="button" className="w-full justify-center">
                Submit Quote Request
              </Button>
            </div>
          </form>
        </div>
      </PageSection>
    </div>
  );
}
