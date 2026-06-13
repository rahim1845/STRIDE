import Link from "next/link";
import type { ReactNode, ButtonHTMLAttributes } from "react";

type Variant = "solid" | "ghost" | "ghost-dark";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 font-body text-sm font-medium tracking-wide transition-colors duration-300";

const variants: Record<Variant, string> = {
  solid: "bg-bone text-graphite hover:bg-accent",
  ghost:
    "border border-bone/25 text-bone hover:border-accent hover:text-accent",
  "ghost-dark":
    "border border-graphite/30 text-graphite hover:border-graphite hover:bg-graphite hover:text-bone",
};

export function ButtonLink({
  href,
  variant = "solid",
  children,
  className = "",
}: {
  href: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}

export function Button({
  variant = "solid",
  children,
  className = "",
  ...rest
}: {
  variant?: Variant;
  children: ReactNode;
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
}
