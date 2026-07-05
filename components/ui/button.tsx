import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  className?: string;
  href?: string;
  variant?: ButtonVariant;
};

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#10231b] text-white shadow-sm hover:bg-[#163426] focus-visible:outline-[#b08a2d]",
  secondary:
    "border border-[#10231b]/15 bg-white text-[#10231b] hover:border-[#b08a2d] hover:text-[#b08a2d]",
  ghost: "bg-transparent text-[#10231b] hover:bg-[#10231b]/5",
};

export function Button({
  children,
  className,
  href,
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

  if (href) {
    return (
      <Link
        href={href}
        className={cn(baseClasses, variantStyles[variant], className)}
      >
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={cn(baseClasses, variantStyles[variant], className)} {...props}>
      {children}
    </button>
  );
}
