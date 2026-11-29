import type { Metadata } from "next";
import PageHero from "@/components/sections/pagehero";
import ContactForm from "@/components/sections/contactform";
import Reveal from "@/components/animations/reveal";
import { company } from "@/data/company";
import { whatsappLink } from "@/lib/contact";
import { getServices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: `Hubungi ${company.name} untuk mendiskusikan proyek digital Anda.`,
};

export default async function ContactPage() {
  const services = await getServices();
  const { contact, social } = company;
  const hasWhatsapp = contact.whatsapp.replace(/\D/g, "").length > 0;
  const socials = Object.entries(social).filter(([, url]) => url);

  return (
    <main id="main">
      <PageHero
        eyebrow="Contact"
        title="Let's build something together."
        description="Ceritakan kebutuhan Anda. Pesan akan dibuka di WhatsApp dengan format yang rapi, sehingga kami bisa langsung menanggapi."
      />

      <section className="container-acm pb-24 md:pb-32">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <div className="space-y-10">
              <div>
                <p className="text-eyebrow text-lime">Kontak</p>
                <ul className="mt-4 space-y-2 text-lg">
                  {contact.email && (
                    <li>
                      <a href={`mailto:${contact.email}`} className="hover:text-lime">
                        {contact.email}
                      </a>
                    </li>
                  )}
                  {contact.phone && <li>{contact.phone}</li>}
                  {contact.address && <li className="text-muted">{contact.address}</li>}
                  {!contact.email && !contact.phone && !contact.address && (
                    <li className="text-sm text-muted">
                      Belum diisi. Edit di src/data/company.ts.
                    </li>
                  )}
                </ul>
              </div>

              {socials.length > 0 && (
                <div>
                  <p className="text-eyebrow text-lime">Sosial Media</p>
                  <ul className="mt-4 space-y-2">
                    {socials.map(([name, url]) => (
                      <li key={name}>
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="capitalize text-muted hover:text-lime"
                        >
                          {name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {hasWhatsapp && (
                <a
                  href={whatsappLink(contact.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor
                  className="inline-flex rounded-full border border-lime px-7 py-4 font-heading text-sm uppercase tracking-wide text-lime transition-colors hover:bg-lime hover:text-charcoal"
                >
                  Chat via WhatsApp
                </a>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ContactForm serviceOptions={services.map((s) => s.title)} />
          </Reveal>
        </div>
      </section>
    </main>
  );
}