export const marqueeItems: string[] = [
  "Digital Marketing",
  "Website Development",
  "AI Content Production",
  "Videography",
  "Branding",
  "Meta Ads Management",
];

export interface HomeSectionMeta {
  id: string;
  title: string;
  phase: string;
  tone: "dark" | "light" | "lime";
}

/** Kerangka section homepage. Akan diganti komponen asli di phase berikutnya. */
export const homeSections: HomeSectionMeta[] = [
  { id: "introduction", title: "Company Introduction", phase: "Phase 4", tone: "dark" },
  { id: "services", title: "Services Overview", phase: "Phase 4", tone: "light" },
  { id: "works", title: "Selected Works", phase: "Phase 4", tone: "dark" },
  { id: "why-acm", title: "Why Choose ACM", phase: "Phase 4", tone: "dark" },
  { id: "process", title: "Our Process", phase: "Phase 4", tone: "light" },
  { id: "testimonials", title: "Client Testimonials", phase: "Phase 4", tone: "dark" },
  { id: "cta", title: "Call to Action", phase: "Phase 4", tone: "lime" },
];

export const whyAcm = [
  {
    title: "Creativity",
    description: "Ide dan arahan visual yang membuat brand mudah dikenali dan diingat.",
  },
  {
    title: "Technology",
    description: "Pemanfaatan teknologi modern, dari pengembangan website hingga AI, untuk hasil yang efisien.",
  },
  {
    title: "Strategy",
    description: "Setiap karya berangkat dari tujuan bisnis dan dapat diukur hasilnya.",
  },
];

export const processSteps = [
  { title: "Discover", description: "Memahami bisnis, audiens, dan tujuan Anda." },
  { title: "Plan", description: "Merumuskan strategi, konsep, dan lingkup kerja." },
  { title: "Create", description: "Merancang dan memproduksi dengan arahan kreatif yang jelas." },
  { title: "Grow", description: "Meluncurkan, mengukur hasil, lalu menyempurnakan." },
];