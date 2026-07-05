import Link from "next/link";

import { Container } from "@/components/ui/container";
import { company, contactInfo, footerLinks, socialLinks } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-[#10231b]/10 bg-[#10231b] text-white">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <p className="text-xl font-semibold">{company.name}</p>
          <p className="mt-3 max-w-md text-sm leading-7 text-white/80">
            {company.description}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c8a84b]">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c8a84b]">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            <li>{contactInfo.phone}</li>
            <li>{contactInfo.email}</li>
            <li>{contactInfo.address}</li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            {socialLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium text-[#c8a84b] transition hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-5 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <p>Reliable logistics, delivered with precision.</p>
        </Container>
      </div>
    </footer>
  );
}
