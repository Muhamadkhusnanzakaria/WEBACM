import type { Article } from "@/types";

/**
 * PLACEHOLDER: dua entri di bawah hanya contoh struktur.
 * Ganti dengan artikel asli, lalu hapus entri yang punya placeholder: true.
 * Syarat: array ini tidak boleh kosong (dibutuhkan saat build).
 * Kategori dibuat otomatis dari field `category` tiap artikel.
 */
export const articles: Article[] = [
  {
    slug: "artikel-placeholder-01",
    title: "Artikel Placeholder 01",
    excerpt: "Ringkasan artikel akan tampil di sini.",
    category: "Digital Marketing",
    date: "",
    featured: true,
    body: [],
    placeholder: true,
  },
  {
    slug: "artikel-placeholder-02",
    title: "Artikel Placeholder 02",
    excerpt: "Ringkasan artikel akan tampil di sini.",
    category: "Website",
    date: "",
    body: [],
    placeholder: true,
  },
];

export const getArticleBySlug = (slug: string) => articles.find((a) => a.slug === slug);

export const articleCategories: string[] = [
  "All",
  ...Array.from(new Set(articles.map((a) => a.category))),
];