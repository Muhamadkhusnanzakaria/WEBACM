import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/types";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  service: Service;
  index: number;
  tone?: "dark" | "light";
}

export default function ServiceCard({ service, index, tone = "dark" }: ServiceCardProps) {
  const light = tone === "light";

  return (
    <Link
      href={`/services/${service.slug}`}
      data-cursor
      className={cn(
        "group flex min-h-72 flex-col justify-between border p-6 transition-colors duration-500 md:p-8",
        light
          ? "border-line-dark hover:bg-charcoal hover:text-offwhite"
          : "border-line hover:bg-lime hover:text-charcoal",
      )}
    >
      <div className="flex items-start justify-between">
        <span
          className={cn(
            "text-eyebrow transition-colors",
            light ? "text-violet group-hover:text-lime" : "text-lime group-hover:text-charcoal",
          )}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className="size-6 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
        />
      </div>
      <div>
        <h3 className="font-heading text-3xl font-bold md:text-4xl">{service.title}</h3>
        <p
          className={cn(
            "mt-3 text-sm transition-colors",
            light
              ? "text-muted-dark group-hover:text-muted"
              : "text-muted group-hover:text-charcoal/70",
          )}
        >
          {service.shortDescription}
        </p>
      </div>
    </Link>
  );
}