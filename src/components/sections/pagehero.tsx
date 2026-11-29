import type { ReactNode } from "react";
import Reveal from "@/components/animations/reveal";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
}

export default function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="container-acm pb-16 pt-40 md:pb-24 md:pt-52">
      <Reveal>
        <p className="text-eyebrow text-lime">{eyebrow}</p>
        <h1 className="text-display-md mt-4 max-w-5xl">{title}</h1>
      </Reveal>
      {description && (
        <Reveal delay={0.15}>
          <p className="mt-8 max-w-2xl text-lg text-muted">{description}</p>
        </Reveal>
      )}
      {children && <Reveal delay={0.25} className="mt-10">{children}</Reveal>}
    </section>
  );
}