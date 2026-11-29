import { company } from "@/data/company";
import { siteUrl } from "@/lib/site";

export function organizationSchema() {
  const { contact, social } = company;
  const sameAs = Object.values(social).filter(Boolean);
  const phone = contact.whatsapp.replace(/\D/g, "");

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    alternateName: company.shortName,
    url: siteUrl,
    logo: `${siteUrl}/assets/images/logo/logo.png`,
    description: company.description,
    foundingDate: "2025",
    ...(contact.email ? { email: contact.email } : {}),
    ...(contact.address
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: contact.address,
            addressCountry: "ID",
          },
        }
      : {}),
    ...(phone
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer service",
            telephone: `+${phone}`,
          },
        }
      : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}