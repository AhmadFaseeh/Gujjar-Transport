import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/common/section-heading";

const testimonials = [
  {
    name: "Aisha Rahman",
    company: "Al Noor Trading",
    review:
      "Professional, responsive, and highly dependable. Their team made our GCC shipment flow effortless.",
  },
  {
    name: "Mohammed Haddad",
    company: "Apex Industrial Supplies",
    review:
      "The service quality stood out from the first booking. On-time movement and excellent communication every time.",
  },
  {
    name: "Lina Sayegh",
    company: "BluePeak Logistics",
    review:
      "A premium logistics partner with real regional expertise. Our cross-border deliveries are now much smoother.",
  },
];

export function Testimonials() {
  return (
    <section className="border-b border-[#10231b]/10 bg-white">
      <Container className="py-20">
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted by businesses that value premium logistics."
          description="Clients rely on Gujjar Transport for punctual service, clear communication, and dependable regional delivery."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="rounded-[1.5rem] border border-[#10231b]/10 bg-[#fffdfa] p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(16,35,27,0.12)]">
              <div className="text-[#b08a2d]">★★★★★</div>
              <p className="mt-5 text-lg leading-8 text-[#4b5d56]">“{testimonial.review}”</p>
              <div className="mt-8">
                <p className="text-lg font-semibold text-[#10231b]">{testimonial.name}</p>
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#4b5d56]">{testimonial.company}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
