import Link from "next/link";
import Image from "next/image";

type BrandLogoProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  theme?: "light" | "dark";
};

export function BrandLogo({ className = "", size = "md", showTagline = true, theme = "dark" }: BrandLogoProps) {
  const sizeClasses = {
    sm: {
      emblem: "h-9 w-9",
      imgSize: 36,
      title: "text-sm",
      sub: "text-[9px]",
    },
    md: {
      emblem: "h-11 w-11",
      imgSize: 44,
      title: "text-base sm:text-lg",
      sub: "text-[10px]",
    },
    lg: {
      emblem: "h-14 w-14",
      imgSize: 56,
      title: "text-xl sm:text-2xl",
      sub: "text-xs",
    },
  }[size];

  const isLight = theme === "light";

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Exact Brand Emblem Image */}
      <div className={`relative ${sizeClasses.emblem} shrink-0 transition-transform group-hover:scale-105`}>
        <img
          src="/icon.png"
          alt="Gujjar Transport"
          width={sizeClasses.imgSize}
          height={sizeClasses.imgSize}
          className="w-full h-full object-contain drop-shadow-md"
        />
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-1.5 leading-none">
          <span
            className={`${sizeClasses.title} font-black tracking-wider uppercase ${
              isLight ? "text-[#0F172A]" : "text-white"
            }`}
          >
            GUJJAR
          </span>
          <span className={`${sizeClasses.title} font-black text-[#65A30D] sm:text-[#84CC16] tracking-wide uppercase`}>
            TRANSPORT
          </span>
        </div>

        {showTagline && (
          <div className="flex items-center gap-1.5 mt-1 leading-none">
            <span
              className={`${sizeClasses.sub} font-bold tracking-[0.2em] uppercase ${
                isLight ? "text-slate-500" : "text-slate-400"
              }`}
            >
              GULF LOGISTICS • OMAN
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
