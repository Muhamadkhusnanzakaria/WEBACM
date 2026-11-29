import type { Metadata } from "next";
import PageHero from "@/components/sections/pagehero";
import PricingSection from "@/components/sections/pricingsection";
import AnchorNav from "@/components/sections/anchornav";
import CTASection from "@/components/sections/CTSsection";
import HashScroll from "@/components/animations/hashscroll";
import Reveal from "@/components/animations/reveal";
import { company } from "@/data/company";
import { getPricingExtras, getPricingGroups } from "@/lib/content";
import { formatRupiah } from "@/lib/formats";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Paket dan harga layanan digital marketing, AI content, website, videografi, branding, dan Meta Ads dari PT Algoritma Cipta Media.",
};

export default async function PricingPage() {
  const [groups, extras] = await Promise.all([getPricingGroups(), getPricingExtras()]);

  return (
    <main id="main">
      <HashScroll />

      <PageHero
        eyebrow="Pricing"
        title="Packages built for every stage of growth."
        description={`${extras.validity}. Harga di bawah adalah harga dasar dan dapat disesuaikan dengan kebutuhan project.`}
      />

      <AnchorNav items={groups.map((g) => ({ id: g.id, label: g.title }))} />

      {groups.map((group, i) => (
        <PricingSection
          key={group.id}
          group={group}
          tone={i % 2 === 0 ? "dark" : "light"}
          whatsapp={company.contact.whatsapp}
        />
      ))}

      {/* Add-on */}
      <section id="add-on" className="theme-light section-space scroll-mt-24">
        <div className="container-acm grid gap-14 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className="text-eyebrow text-violet">Custom Add-On</p>
              <h2 className="mt-4 font-heading text-4xl font-bold md:text-5xl">
                Kebutuhan di luar paket.
              </h2>
              <p className="mt-4 text-muted-dark">
                Kebutuhan tambahan di luar paket standar dapat disesuaikan mengikuti kebutuhan
                project.
              </p>
            </Reveal>
            <dl className="mt-8">
              {extras.addOns.fixed.map((item) => (
                <div
                  key={item.label}
                  className="flex items-baseline justify-between gap-6 border-b border-line-dark py-4"
                >
                  <dt>{item.label}</dt>
                  <dd className="font-heading text-xl font-bold">
                    {formatRupiah(item.price)}{" "}
                    <span className="text-sm font-normal text-muted-dark">{item.unit}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <Reveal>
            <p className="text-eyebrow text-violet">By Request</p>
            <p className="mt-4 text-muted-dark">
              Item berikut diinformasikan melalui penawaran terpisah (quotation) sesuai kebutuhan
              project Anda.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {extras.addOns.custom.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-line-dark px-4 py-2 text-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Ketentuan umum */}
      <section id="ketentuan" className="section-space scroll-mt-24">
        <div className="container-acm grid gap-10 md:grid-cols-[1fr_2fr]">
          <Reveal>
            <p className="text-eyebrow text-lime">Ketentuan Umum</p>
            <p className="mt-4 text-muted">
              Berlaku untuk seluruh layanan yang tercantum dalam pricelist ini.
            </p>
          </Reveal>
          <ol className="space-y-5">
            {extras.terms.map((term, i) => (
              <li key={term} className="flex gap-5 border-b border-line pb-5">
                <span className="text-eyebrow shrink-0 pt-1 text-lime">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{term}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTASection />
    </main>
  );
}