import Link from "next/link";
import { company } from "@/data/company";
import { ctaLink, type NavLink } from "@/data/navigation";
import CurrentYear from "@/components/ui/currentyear";

export default function Footer({ links }: { links: NavLink[] }) {
  const { contact, social } = company;
  const hasContact = contact.email || contact.phone || contact.address || social.instagram;

  return (
    <footer className="border-t border-line">
      <div className="container-acm py-16 md:py-24">
        <p className="text-display-md max-w-4xl">{company.tagline}</p>

        <div className="mt-16 grid gap-12 md:grid-cols-3">
          <div>
            <p className="font-heading text-lg font-medium">{company.name}</p>
            <p className="mt-3 max-w-sm text-sm text-muted">{company.description}</p>
          </div>

          <nav aria-label="Navigasi footer">
            <p className="text-eyebrow text-lime">Menu</p>
            <ul className="mt-4 space-y-2">
              {[...links, ctaLink].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-muted transition-colors hover:text-lime">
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
                {social.instagram && (
                  <li>
                    <a
                      href={social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-lime"
                    >
                      Instagram
                    </a>
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>

        <p className="mt-16 border-t border-line pt-6 text-sm text-muted">
          &copy; <CurrentYear /> {company.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}