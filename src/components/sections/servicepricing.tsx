import Reveal from "@/components/animations/reveal";
import Button from "@/components/ui/button";
import { formatRupiah } from "@/lib/formats";
import type { PricingGroup } from "@/types";

export default function ServicePricing({ groups }: { groups: PricingGroup[] }) {
  if (groups.length === 0) return null;

  return (
    <section className="section-space bg-charcoal-soft">
      <div className="container-acm">
        <Reveal>
          <p className="text-eyebrow text-lime">Paket &amp; Harga</p>
        </Reveal>

        <div className="mt-10 space-y-14">
          {groups.map((group) => (
            <div key={group.id}>
              {groups.length > 1 && (
                <h3 className="font-heading text-3xl font-bold">{group.title}</h3>
              )}
              <ul className="mt-6 grid gap-4 md:grid-cols-3">
                {group.tiers.map((tier) => (
                  <li key={tier.name}>
                    <Reveal className="h-full">
                      <div className="h-full border border-line p-6">
                        <p className="text-eyebrow text-lime">{tier.name}</p>
                        <p className="mt-4 font-heading text-3xl font-bold">
                          {formatRupiah(tier.price)}
                        </p>
                        <p className="mt-1 text-sm text-muted">{tier.unit}</p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
              <Button href={`/pricing#${group.id}`} className="mt-6">
                Lihat detail paket
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}