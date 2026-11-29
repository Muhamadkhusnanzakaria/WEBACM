import { cn } from "@/lib/utils";
import type { HomeSectionMeta } from "@/data/home";
import Reveal from "@/components/animations/reveal";

interface Props extends HomeSectionMeta {
  index: number;
}

export default function SectionPlaceholder({ id, title, phase, tone, index }: Props) {
  return (
    <section
      id={id}
      className={cn(
        "section-space",
        tone === "light" && "theme-light",
        tone === "lime" && "bg-lime text-charcoal",
      )}
    >
      <div className="container-acm">
        <Reveal>
          <p
            className={cn(
              "text-eyebrow",
              tone === "dark" && "text-lime",
              tone === "light" && "text-violet",
            )}
          >
            Section {String(index + 1).padStart(2, "0")}
          </p>
          <h2 className="text-display-md mt-4">{title}</h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p
            className={cn(
              "mt-6 max-w-xl",
              tone === "dark" && "text-muted",
              tone === "light" && "text-muted-dark",
            )}
          >
            Placeholder. Konten asli section ini dibuat di {phase}.
          </p>
        </Reveal>
      </div>
    </section>
  );
}