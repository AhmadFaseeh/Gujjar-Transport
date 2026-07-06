import type { ReactNode } from "react";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/common/section-heading";

type PageSectionProps = {
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

export function PageSection({ eyebrow, title, description, children, className }: PageSectionProps) {
  return (
    <section className={className ?? "border-b border-[#10231b]/10 bg-white"}>
      <Container className="py-20">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <div className="mt-12">{children}</div>
      </Container>
    </section>
  );
}
