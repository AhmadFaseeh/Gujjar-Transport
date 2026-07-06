import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

const trustBadges = [
  "10+ Years Experience",
  "GCC Coverage",
  "24/7 Support",
  "Fast Delivery",
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f8f6ef]">
      <Container as="main" className="py-16 sm:py-20 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <section className="max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-[#b08a2d]">
              Premium GCC Transport
            </p>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-[#10231b] sm:text-5xl lg:text-6xl">
              Premium GCC Transportation &amp; Logistics Solutions
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#4b5d56]">
              We deliver dependable cross-border freight, warehousing, and end-to-end
              supply chain support across the UAE, Saudi Arabia, Oman, Qatar,
              Bahrain, and Kuwait.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="#quote" className="w-full sm:w-auto">
                Request Quote
              </Button>
              <Button href="#fleet" variant="secondary" className="w-full sm:w-auto">
                Explore Fleet
              </Button>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {trustBadges.map((badge) => (
                <div
                  key={badge}
                  className="rounded-full border border-[#10231b]/10 bg-white px-4 py-3 text-center text-sm font-medium text-[#10231b] shadow-sm"
                >
                  {badge}
                </div>
              ))}
            </div>
          </section>

          <aside className="relative">
            <div className="absolute inset-0 -translate-x-2 translate-y-2 rounded-[2rem] bg-[#10231b]" />
            <div className="relative overflow-hidden rounded-[2rem] border border-[#10231b]/10 bg-[#f4efe3] p-6 shadow-[0_25px_80px_rgba(16,35,27,0.12)] sm:p-8 lg:p-10">
              <div className="absolute left-6 top-6 h-24 w-24 rounded-full bg-[#b08a2d]/15 blur-3xl" />
              <div className="absolute right-6 top-8 h-20 w-20 rounded-full bg-[#10231b]/10 blur-3xl" />

              <div className="relative rounded-[1.5rem] border border-[#10231b]/10 bg-white p-4 sm:p-6">
                <svg
                  viewBox="0 0 400 260"
                  role="img"
                  aria-label="Premium logistics illustration"
                  className="h-auto w-full"
                >
                  <rect x="24" y="38" width="352" height="188" rx="28" fill="#f8f6ef" />
                  <path d="M70 180h140" stroke="#10231b" strokeWidth="8" strokeLinecap="round" />
                  <path d="M82 180l32-50h90l42 50" fill="none" stroke="#b08a2d" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M232 156h96" stroke="#10231b" strokeWidth="8" strokeLinecap="round" />
                  <path d="M252 121h76" stroke="#10231b" strokeWidth="8" strokeLinecap="round" />
                  <path d="M92 204h64" stroke="#10231b" strokeWidth="8" strokeLinecap="round" />
                  <circle cx="116" cy="198" r="26" fill="#10231b" />
                  <circle cx="286" cy="198" r="26" fill="#10231b" />
                  <path d="M120 92c32-20 64-30 92-30" stroke="#b08a2d" strokeWidth="8" strokeLinecap="round" />
                  <path d="M214 76l52 24" stroke="#10231b" strokeWidth="8" strokeLinecap="round" />
                  <rect x="76" y="86" width="88" height="36" rx="12" fill="#10231b" />
                  <path d="M92 104h56" stroke="#f8f6ef" strokeWidth="6" strokeLinecap="round" />
                </svg>

                <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#10231b]/10 bg-[#f8f6ef] px-4 py-3 text-sm text-[#4b5d56]">
                  <span className="font-semibold text-[#10231b]">24/7 fleet coordination</span>
                  <span className="text-[#b08a2d]">ETA tracking</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
}
