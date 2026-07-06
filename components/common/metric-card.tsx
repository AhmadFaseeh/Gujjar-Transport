import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type MetricCardProps = {
  value: string;
  label: string;
  icon: ReactNode;
  className?: string;
};

export function MetricCard({ value, label, icon, className }: MetricCardProps) {
  return (
    <article
      className={cn(
        "rounded-[1.5rem] border border-[#10231b]/10 bg-[#fffdfa] p-7 shadow-sm transition-transform duration-300 hover:-translate-y-1",
        className,
      )}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f5efe0] text-[#b08a2d]">
        <span aria-hidden="true">{icon}</span>
      </div>
      <p className="text-3xl font-semibold tracking-tight text-[#10231b] sm:text-4xl">
        {value}
      </p>
      <p className="mt-3 text-sm font-medium uppercase tracking-[0.25em] text-[#4b5d56]">
        {label}
      </p>
    </article>
  );
}
