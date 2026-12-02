
import { fetchSanity } from "@/lib/sanity";
import { company } from "@/data/company";

export type SiteSettings = {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  url: string;
  contact: {
    email: string;
    phone: string;
    whatsapp: string;
    address: string;
  };
  social: {
    instagram: string;
    linkedin: string;
    tiktok: string;
    youtube: string;
  };
  seo: {
    title: string;
    description: string;
    image: string;
  };
};

const defaults: SiteSettings = {
  name: company.name,
  shortName: company.shortName,
  tagline: company.tagline,
  description: company.description,
  url: company.url,
  contact: {
    email: company.contact.email,
    phone: company.contact.phone,
    whatsapp: company.contact.whatsapp,
    address: company.contact.address,
  },
  social: {
    instagram: company.social.instagram,
    linkedin: company.social.linkedin,
    tiktok: company.social.tiktok,
    youtube: company.social.youtube,
  },
  seo: {
    title: `${company.name} | ${company.tagline}`,
    description: company.description,
    image: "",
  },
};

export async function getSiteSettings(): Promise<SiteSettings> {
  const saved = await fetchSanity<Partial<SiteSettings> | null>(
    `*[_id == "siteSettings"][0]{
      name,
      shortName,
      tagline,
      description,
      url,
      contact,
      social,
      seo
    }`
  );

  if (!saved) return defaults;

  return {
    ...defaults,
    ...saved,
    contact: { ...defaults.contact, ...saved.contact },
    social: { ...defaults.social, ...saved.social },
    seo: { ...defaults.seo, ...saved.seo },
  };
}
