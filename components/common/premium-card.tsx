import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type PremiumCardProps = {
  icon: ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  className?: string;
};

export function PremiumCard({
  icon,
  title,
  description,
  actionLabel,
  actionHref,
  className,
}: PremiumCardProps) {
  return (
    <article
      className={cn(
        "group rounded-[1.5rem] border border-[#10231b]/10 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(16,35,27,0.12)]",
        className,
      )}
    >
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f5efe0] text-[#b08a2d]">
        <span aria-hidden="true">{icon}</span>
      </div>
      <h3 className="text-xl font-semibold text-[#10231b]">{title}</h3>
      <p className="mt-3 text-base leading-7 text-[#4b5d56]">{description}</p>
      {actionLabel && actionHref ? (
        <div className="mt-6">
          <Button href={actionHref} variant="ghost" className="text-sm">
            {actionLabel}
          </Button>
        </div>
      ) : null}
    </article>
  );
}
