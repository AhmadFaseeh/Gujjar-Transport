import { cn } from "@/lib/utils";

type BrandMarkProps = {
  className?: string;
  compact?: boolean;
};

export function BrandMark({ className, compact = false }: BrandMarkProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#c8a84b]/30 bg-[#0d1613] p-1 shadow-[0_0_0_1px_rgba(200,168,75,0.16)]">
        <svg viewBox="0 0 64 64" className="h-8 w-8" role="img" aria-label="Gujjar Transport logo">
          <rect x="8" y="10" width="48" height="44" rx="12" fill="#111b17" />
          <path d="M20 42h24" stroke="#c8a84b" strokeWidth="3" strokeLinecap="round" />
          <path d="M24 42l11-16h8l10 16" fill="none" stroke="#f5efe0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M22 24h12" stroke="#c8a84b" strokeWidth="3" strokeLinecap="round" />
          <path d="M36 24h8" stroke="#c8a84b" strokeWidth="3" strokeLinecap="round" />
          <circle cx="24" cy="44" r="4" fill="#f5efe0" />
          <circle cx="40" cy="44" r="4" fill="#f5efe0" />
        </svg>
      </div>

      {!compact ? (
        <div>
          <p className="text-base font-semibold text-white">Gujjar Transport</p>
          <p className="text-sm text-[#c8a84b]">Premium Gulf Logistics</p>
        </div>
      ) : null}
    </div>
  );
}
