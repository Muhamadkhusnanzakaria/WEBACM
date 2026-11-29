import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline";
  size?: "md" | "sm";
  className?: string;
  onClick?: () => void;
}

export default function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  onClick,
}: ButtonProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "group inline-flex items-center gap-2 rounded-full font-heading font-medium uppercase tracking-wide transition-colors duration-300",
        size === "md" ? "px-7 py-4 text-sm" : "px-5 py-2.5 text-xs",
        variant === "primary" &&
          "bg-lime text-charcoal hover:bg-offwhite",
        variant === "outline" &&
          "border border-line text-offwhite hover:border-lime hover:text-lime",
        className,
      )}
    >
      {children}
      <ArrowUpRight
        aria-hidden="true"
        className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </Link>
  );
}