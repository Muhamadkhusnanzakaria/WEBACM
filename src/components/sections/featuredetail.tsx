"use client";

import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface Props {
  label: string;
  className?: string;
  children: ReactNode;
}

export default function FeatureDetails({ label, className, children }: Props) {
  return (
    <details className={cn("group", className)} onToggle={() => ScrollTrigger.refresh()}>
      <summary
        data-cursor
        className="flex cursor-pointer list-none items-center justify-between py-5 font-heading text-sm uppercase tracking-wide [&::-webkit-details-marker]:hidden"
      >
        {label}
        <ChevronDown
          aria-hidden="true"
          className="size-5 transition-transform duration-300 group-open:rotate-180"
        />
      </summary>
      {children}
    </details>
  );
}