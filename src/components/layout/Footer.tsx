
import Link from "next/link";
import { ctaLink, type NavLink } from "@/data/navigation";
import CurrentYear from "@/components/ui/currentyear";
import type { SiteSettings } from "@/lib/site-settings";

export default function Footer({
  links,
  siteCompany,
}: {
  links: NavLink[];
  siteCompany: SiteSettings;
}) {
  const { contact, social } = siteCompany;

  const hasContact =
    contact.email ||
    contact.phone ||
    contact.address ||
    social.instagram ||
    social.linkedin ||
    social.tiktok ||
    social.youtube;

  return (
    <footer className="border-t border-line">
      <div className="container-acm py-16 md:py-24">
        <p className="text-display-md max-w-4xl">{siteCompany.tagline}</p>

        <div className="mt-16 grid gap-12 md:grid-cols-3">
          <div>
            <p className="font-heading text-lg font-medium">
              {siteCompany.name}
            </p>
            <p className="mt-3 max-w-sm text-sm text-muted">
              {siteCompany.description}
            </p>
          </div>

          <nav aria-label="Navigasi footer">
            <p className="text-eyebrow text-lime">Menu</p>
            <ul className="mt-4 space-y-2">
              {[...links, ctaLink].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted transition-colors hover:text-lime"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {hasContact && (
            <div>
              <p className="text-eyebrow text-lime">Contact</p>
              <ul className="mt-4 space-y-2 text-muted">
                {contact.email && (
                  <li>
                    <a
                      href={`mailto:${contact.email}`}
                      className="transition-colors hover:text-lime"
                    >
                      {contact.email}
                    </a>
                  </li>
                )}

                {contact.phone && <li>{contact.phone}</li>}

                {contact.address && <li>{contact.address}</li>}

                {[
                  ["Instagram", social.instagram],
                  ["LinkedIn", social.linkedin],
                  ["TikTok", social.tiktok],
                  ["YouTube", social.youtube],
                ].map(([label, url]) =>
                  url ? (
                    <li key={label}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-lime"
                      >
                        {label}
                      </a>
                    </li>
                  ) : null
                )}
              </ul>
            </div>
          )}
        </div>

        <p className="mt-16 border-t border-line pt-6 text-sm text-muted">
          &copy; <CurrentYear /> {siteCompany.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
