import type { Metadata } from "next";
import PageHero from "@/components/sections/pagehero";
import CTASection from "@/components/sections/CTSsection";
import Reveal from "@/components/animations/reveal";
import { company } from "@/data/company";
import { getAbout } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description: company.description,
};

export default async function AboutPage() {
  const { values, ...about } = await getAbout();

  const legal = [
    ["NPWP", company.legal.npwp],
    ["NIB", company.legal.nib],
    ["Akta", company.legal.akta],
  ].filter(([, v]) => v);

  const people = [
    { label: "Leadership", list: about.leadership },
    { label: "Team", list: about.team },
  ].filter((group) => group.list.length > 0);

  const hasMission = about.mission.length > 0;
  const hasVisionOrMission = Boolean(about.vision) || hasMission;

  return (
    <main id="main">
      <PageHero eyebrow="About ACM" title={company.tagline} description={company.description} />

      {/* Story */}
      {about.story && (
        <section className="theme-light section-space">
          <div className="container-acm grid gap-10 md:grid-cols-[1fr_2fr]">
            <Reveal>
              <p className="text-eyebrow text-violet">Our Story</p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="max-w-2xl text-xl md:text-2xl">{about.story}</p>
            </Reveal>
          </div>
        </section>
      )}

      {/* Vision & mission */}
      {hasVisionOrMission && (
        <section className="section-space">
          <div className="container-acm grid gap-16 md:grid-cols-2">
            {about.vision && (
              <Reveal>
                <p className="text-eyebrow text-lime">Vision</p>
                <p className="mt-6 text-xl">{about.vision}</p>
              </Reveal>
            )}
            {hasMission && (
              <Reveal delay={0.1}>
                <p className="text-eyebrow text-lime">Mission</p>
                <ul className="mt-6 space-y-3 text-lg">
                  {about.mission.map((m) => (
                    <li key={m} className="border-b border-line pb-3">
                      {m}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>
        </section>
      )}

      {/* Values */}
      <section className="theme-light section-space">
        <div className="container-acm">
          <Reveal>
            <p className="text-eyebrow text-violet">Company Values</p>
          </Reveal>
          <ul className="mt-10 grid gap-px md:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v} delay={(i % 3) * 0.08}>
                <li className="border border-line-dark p-6 md:p-8">
                  <span className="text-eyebrow text-violet">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-10 font-heading text-3xl font-bold">{v}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Leadership & team (hanya jika sudah ada datanya) */}
      {people.map(({ label, list }) => (
        <section key={label} className="section-space">
          <div className="container-acm">
            <Reveal>
              <p className="text-eyebrow text-lime">{label}</p>
            </Reveal>
            <ul className="mt-10 grid gap-8 md:grid-cols-3">
              {list.map((m) => (
                <li key={m.name}>
                  <p className="font-heading text-2xl font-bold">{m.name}</p>
                  <p className="text-muted">{m.role}</p>
                  {m.bio && <p className="mt-3 text-sm text-muted">{m.bio}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      {/* Legal */}
      {legal.length > 0 && (
        <section className="theme-light section-space">
          <div className="container-acm">
            <p className="text-eyebrow text-violet">Legal Information</p>
            <dl className="mt-8 space-y-3">
              <div className="flex gap-6 border-b border-line-dark pb-3">
                <dt className="w-32 text-muted-dark">Nama</dt>
                <dd>{company.name}</dd>
              </div>
              {legal.map(([k, v]) => (
                <div key={k} className="flex gap-6 border-b border-line-dark pb-3">
                  <dt className="w-32 text-muted-dark">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      <CTASection />
    </main>
  );
}