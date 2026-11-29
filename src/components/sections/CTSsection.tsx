import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/animations/reveal";
import Magnetic from "@/components/animations/magnetic";

export default function CTASection() {
  return (
    <section id="cta" className="section-space bg-lime text-charcoal">
      <div className="container-acm">
        <Reveal>
          <p className="text-eyebrow">Let&apos;s Talk</p>
          <h2 className="text-display-md mt-4 max-w-4xl">Have an idea? Let&apos;s build it together.</h2>
        </Reveal>
        <Reveal delay={0.15} className="mt-10">
          <Magnetic>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-charcoal px-7 py-4 font-heading text-sm font-medium uppercase tracking-wide text-lime transition-colors duration-300 hover:bg-offwhite hover:text-charcoal"
            >
              Start a Project
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
}