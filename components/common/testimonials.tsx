import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Aisha Rahman",
    title: "Logistics Manager",
    company: "Al Noor Trading Co.",
    country: "🇦🇪 Dubai, UAE",
    review:
      "Professional, responsive, and highly dependable. Their team made our GCC shipment flow effortless from Sohar to Dubai. The customs coordination alone saved us 2 days.",
    rating: 5,
  },
  {
    name: "Mohammed Haddad",
    title: "Supply Chain Director",
    company: "Apex Industrial Supplies",
    country: "🇸🇦 Riyadh, KSA",
    review:
      "The service quality stood out from the first booking. On-time movement and excellent communication every time. We now trust Gujjar Transport for all our Oman-to-KSA routes.",
    rating: 5,
  },
  {
    name: "Lina Sayegh",
    title: "Operations Director",
    company: "BluePeak Logistics",
    country: "🇶🇦 Doha, Qatar",
    review:
      "A premium logistics partner with real regional expertise. Our cross-border deliveries are now much smoother, and the GPS tracking gives us confidence every step of the way.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="section-divider bg-[#F3EFE6]">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-eyebrow mb-3">Client Testimonials</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0D1F17] tracking-tight mb-4">
            Trusted by businesses that value premium logistics.
          </h2>
          <p className="text-[#3A5249] text-lg leading-8">
            Clients rely on Gujjar Transport for punctual service, clear communication, and dependable regional delivery.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <article
              key={t.name}
              className="premium-card p-8 flex flex-col"
            >
              <div className="flex items-start justify-between mb-5">
                <div className="flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#D4AF37] text-[#D4AF37]" />
                  ))}
                </div>
                <Quote className="h-8 w-8 text-[rgba(212,175,55,0.25)] -scale-x-100 -scale-y-100" />
              </div>
              <p className="text-[#3A5249] text-base leading-7 flex-1 mb-6">
                "{t.review}"
              </p>
              <div className="border-t border-[rgba(16,35,27,0.06)] pt-5 flex items-center gap-3">
                <div className="h-11 w-11 rounded-full bg-gradient-to-br from-[#10231B] to-[#163426] flex items-center justify-center text-white font-bold text-base shrink-0">
                  {t.name[0]}
                </div>
                <div>
                  <p className="font-bold text-[#0D1F17] text-sm">{t.name}</p>
                  <p className="text-[#6B8C7D] text-xs font-medium">{t.title} · {t.company}</p>
                  <p className="text-[10px] text-[#D4AF37] font-semibold mt-0.5">{t.country}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
