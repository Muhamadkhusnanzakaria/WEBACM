export interface CompanyInfo {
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
  legal: {
    npwp: string;
    nib: string;
    akta: string;
  };
  social: {
    instagram: string;
    linkedin: string;
    tiktok: string;
    youtube: string;
  };
}

/** Aset gambar/video yang bisa diganti tanpa menyentuh komponen UI */
export interface MediaAsset {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  poster?: string; // untuk video
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  problems: string[];
  scope: string[];
  process: ProcessStep[];
  deliverables: string[];
}

export type ProjectCategory =
  | "Website"
  | "Branding"
  | "Digital Marketing"
  | "Videography"
  | "AI Content";

export interface Project {
  slug: string;
  title: string;
  client: string;
  category: ProjectCategory;
  year: string;
  summary: string;
  background: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  serviceSlugs: string[]; // slug layanan terkait (lihat services.ts)
  cover?: string; // nama file di public/assets/images/portfolio/ atau URL penuh (Sanity)
  video?: string; // nama file di public/assets/videos/portfolio/ atau URL penuh
  videoUrl?: string; // link video lengkap (YouTube/Vimeo), dari Sanity
  poster?: string; // nama file poster video (images/portfolio/)
  gallery?: { src: string; alt: string }[]; // nama file atau URL penuh
  placeholder?: boolean; // tandai entri contoh; hapus saat data asli diisi
}

export interface TeamMember {
  name: string;
  role: string;
  photo?: string; // nama file di public/assets/images/team/
  bio?: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // "YYYY-MM-DD", kosongkan jika belum ada
  readTime?: string; // contoh: "5 menit baca"
  author?: string;
  cover?: string; // nama file di public/assets/images/insights/
  featured?: boolean;
  body: string[]; // satu string = satu paragraf
  placeholder?: boolean; // tandai entri contoh; hapus saat data asli diisi
  videoUrl?: string; // link video lengkap (YouTube/Vimeo), dari Sanity
}

export interface PricingTier {
  name: string;
  badge: "HEMAT" | "TERLARIS" | "PRO";
  price: number;
  unit: string;
  detail?: string[];
  summary: string[];
  bestFor: string;
}

export interface PricingGroup {
  id: string; // dipakai sebagai anchor: /pricing#id
  serviceSlug: string;
  title: string;
  variantLabel?: string; // teks tombol bila satu layanan punya lebih dari satu kelompok
  description: string;
  tiers: PricingTier[];
  features: { label: string; values: string[] }[];
  note?: string;
}

export interface AddOnPrice {
  label: string;
  price: number;
  unit: string;
}