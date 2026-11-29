import Reveal from "@/components/animations/reveal";
import { whyAcm } from "@/data/home";

export default function WhyAcm() {
  return (
    <section id="why-acm" className="section-space bg-charcoal-soft">
      <div className="container-acm">
        <Reveal>
          <p className="text-eyebrow text-lime">Why Choose ACM</p>
          <h2 className="text-display-md mt-4 max-w-4xl">
            Creativity, technology, and strategy in one team.
          </h2>
        </Reveal>

        <ul className="mt-14 grid gap-10 md:grid-cols-3">
          {whyAcm.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.1}>
              <li className="border-t border-lime pt-6">
                <span className="text-eyebrow text-lime">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 font-heading text-4xl font-bold">{item.title}</h3>
                <p className="mt-4 text-muted">{item.description}</p>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}