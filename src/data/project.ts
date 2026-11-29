import type { Project, ProjectCategory } from "@/types";

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "Website",
  "Branding",
  "Digital Marketing",
  "Videography",
  "AI Content",
];

/**
 * PLACEHOLDER: dua entri di bawah hanya contoh struktur.
 * Ganti dengan proyek asli, lalu hapus entri yang punya placeholder: true.
 * Syarat: array ini tidak boleh kosong (dibutuhkan saat build).
 */
export const projects: Project[] = [
  {
    slug: "project-placeholder-01",
    title: "Project Placeholder 01",
    client: "Nama klien",
    category: "Website",
    year: "202X",
    summary: "Ringkasan singkat proyek akan tampil di sini.",
    background: "",
    challenge: "",
    solution: "",
    deliverables: [],
    serviceSlugs: ["website-development"],
    placeholder: true,
  },
  {
    slug: "project-placeholder-02",
    title: "Project Placeholder 02",
    client: "Nama klien",
    category: "Branding",
    year: "202X",
    summary: "Ringkasan singkat proyek akan tampil di sini.",
    background: "",
    challenge: "",
    solution: "",
    deliverables: [],
    serviceSlugs: ["branding"],
    placeholder: true,
  },
];

export const getProjectBySlug = (slug: string) => projects.find((p) => p.slug === slug);