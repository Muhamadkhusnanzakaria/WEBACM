import Reveal from "@/components/animations/reveal";
import { processSteps } from "@/data/home";

export default function ProcessSection() {
  return (
    <section id="process" className="theme-light section-space">
      <div className="container-acm">
        <Reveal>
          <p className="text-eyebrow text-violet">Our Process</p>
          <h2 className="text-display-md mt-4 max-w-4xl">From first idea to real growth.</h2>
        </Reveal>

        <ol className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.08}>
              <li className="border-t border-charcoal pt-6">
                <span className="text-eyebrow text-violet">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-heading text-3xl font-bold">{step.title}</h3>
                <p className="mt-3 text-muted-dark">{step.description}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}