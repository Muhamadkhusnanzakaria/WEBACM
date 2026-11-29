"use client";

import { useState } from "react";
import ProjectCard from "@/components/cards/projectcard";
import type { Project, ProjectCategory } from "@/types";
import { cn } from "@/lib/utils";

export default function WorksGrid({
  projects,
  categories,}: {
    projects: Project[];
    categories: ("All" | ProjectCategory)[];
  }) {
    const [active, setActive] = useState<"All" | ProjectCategory>("All");
    const list =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section className="container-acm pb-24 md:pb-32">
      <div
        role="group"
        aria-label="Filter kategori"
        className="flex flex-wrap gap-2"
      >
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            aria-pressed={active === cat}
            onClick={() => setActive(cat)}
            className={cn(
              "rounded-full border px-5 py-2 font-heading text-xs uppercase tracking-wide transition-colors",
              active === cat
                ? "border-lime bg-lime text-charcoal"
                : "border-line text-offwhite hover:border-lime hover:text-lime",
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <p className="mt-16 text-muted">Belum ada proyek pada kategori ini.</p>
      ) : (
        <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {list.map((project, i) => (
            <div
              key={`${active}-${project.slug}`}
              className="animate-fade-up"
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
