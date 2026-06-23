import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4A3D] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-[#2F4A3D] text-white shadow-[0_14px_30px_rgba(47,74,61,0.22)] hover:-translate-y-0.5 hover:bg-[#253C32]",
  secondary:
    "bg-[#A46F4D] text-white shadow-[0_14px_30px_rgba(164,111,77,0.18)] hover:-translate-y-0.5 hover:bg-[#8F5E3F]",
  ghost:
    "bg-transparent text-[#2F4A3D] hover:bg-[#F8F4EC]",
  outline:
    "border border-[#2F4A3D]/25 bg-white text-[#2F4A3D] hover:-translate-y-0.5 hover:border-[#2F4A3D] hover:bg-[#F8F4EC]",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-sm",
  lg: "h-14 px-7 text-base",
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
};

export function ButtonLink({
  className,
  href,
  variant = "primary",
  size = "md",
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </Link>
  );
}
