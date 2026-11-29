import Link from "next/link";
import { Check, Minus } from "lucide-react";
import Reveal from "@/components/animations/reveal";
import FeatureDetails from "@/components/sections/featuredetail";
import { whatsappLink } from "@/lib/contact";
import { formatRupiah } from "@/lib/formats";
import { cn } from "@/lib/utils";
import type { PricingGroup, PricingTier } from "@/types";

interface Props {
  group: PricingGroup;
  tone: "dark" | "light";
  whatsapp: string;
}

function Cell({ value }: { value: string }) {
  if (value === "✓") {
    return (
      <>
        <Check aria-hidden="true" className="size-5" />
        <span className="sr-only">Termasuk</span>
      </>
    );
  }
  if (value === "—") {
    return (
      <>
        <Minus aria-hidden="true" className="size-5 opacity-40" />
        <span className="sr-only">Tidak termasuk</span>
      </>
    );
  }
  return <>{value}</>;
}

export default function PricingSection({ group, tone, whatsapp }: Props) {
  const light = tone === "light";
  const hasWhatsapp = whatsapp.replace(/\D/g, "").length > 0;
  const muted = light ? "text-muted-dark" : "text-muted";
  const line = light ? "border-line-dark" : "border-line";
  const accent = light ? "text-violet" : "text-lime";

  const message = (tier: PricingTier) =>
    `Halo ACM, saya tertarik dengan paket ${tier.name} (${group.title}), ${formatRupiah(tier.price)} ${tier.unit}. Boleh minta info lebih lanjut?`;

  return (
    <section id={group.id} className={cn("section-space scroll-mt-24", light && "theme-light")}>
      <div className="container-acm">
        <Reveal>
          <p className={cn("text-eyebrow", accent)}>Paket</p>
          <h2 className="mt-4 font-heading text-4xl font-bold md:text-6xl">{group.title}</h2>
          <p className={cn("mt-5 max-w-2xl text-lg", muted)}>{group.description}</p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {group.tiers.map((tier) => {
            const hot = tier.badge === "TERLARIS";
            const ctaClass = cn(
              "inline-flex w-full items-center justify-center rounded-full px-6 py-3 font-heading text-xs font-medium uppercase tracking-wide transition-colors duration-300",
              hot
                ? light
                  ? "bg-charcoal text-lime hover:bg-violet hover:text-offwhite"
                  : "bg-lime text-charcoal hover:bg-offwhite"
                : light
                  ? "border border-line-dark hover:bg-charcoal hover:text-lime"
                  : "border border-line hover:border-lime hover:text-lime",
            );

            return (
              <Reveal key={tier.name} className="h-full">
                <div
                  className={cn(
                    "flex h-full flex-col border p-6 md:p-8",
                    hot
                      ? light
                        ? "border-charcoal bg-white"
                        : "border-lime bg-charcoal-soft"
                      : line,
                  )}
                >
                  <span
                    className={cn(
                      "text-eyebrow inline-block self-start rounded-full px-3 py-1",
                      hot
                        ? light
                          ? "bg-charcoal text-lime"
                          : "bg-lime text-charcoal"
                        : cn("border", line, muted),
                    )}
                  >
                    {tier.badge}
                  </span>

                  <p className="mt-6 font-heading text-lg font-medium">{tier.name}</p>
                  <p className="mt-2 font-heading text-4xl font-bold md:text-5xl">
                    {formatRupiah(tier.price)}
                  </p>
                  <p className={cn("mt-1 text-sm", muted)}>{tier.unit}</p>

                  {tier.detail && (
                    <ul className={cn("mt-4 space-y-1 text-sm", muted)}>
                      {tier.detail.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  )}

                  <ul className="mt-6 space-y-3">
                    {tier.summary.map((s) => (
                      <li key={s} className="flex gap-3">
                        <Check
                          aria-hidden="true"
                          className={cn("mt-1 size-4 shrink-0", accent)}
                        />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-6 text-sm">
                    <span className={muted}>Cocok untuk: </span>
                    {tier.bestFor}
                  </p>

                  <div className="mt-auto pt-8">
                    {hasWhatsapp ? (
                      <a
                        href={whatsappLink(whatsapp, message(tier))}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor
                        className={ctaClass}
                      >
                        Tanya paket ini
                      </a>
                    ) : (
                      <Link href="/contact" data-cursor className={ctaClass}>
                        Hubungi kami
                      </Link>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <FeatureDetails label="Perbandingan fitur lengkap" className={cn("mt-10 border-t", line)}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption className="sr-only">Perbandingan fitur paket {group.title}</caption>
              <thead>
                <tr className={cn("border-b", line)}>
                  <th scope="col" className="py-3 pr-4 font-heading text-xs uppercase tracking-wide">
                    Fitur
                  </th>
                  {group.tiers.map((tier) => (
                    <th
                      key={tier.name}
                      scope="col"
                      className="px-4 py-3 font-heading text-xs uppercase tracking-wide"
                    >
                      {tier.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {group.features.map((feature) => (
                  <tr key={feature.label} className={cn("border-b", line)}>
                    <th scope="row" className={cn("py-3 pr-4 font-normal", muted)}>
                      {feature.label}
                    </th>
                    {feature.values.map((value, i) => (
                      <td key={i} className="px-4 py-3">
                        <Cell value={value} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {group.note && <p className={cn("mt-6 max-w-3xl text-sm", muted)}>*{group.note}</p>}
        </FeatureDetails>
      </div>
    </section>
  );
}