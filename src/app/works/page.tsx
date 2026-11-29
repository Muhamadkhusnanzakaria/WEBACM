import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/sections/pagehero";
import WorksGrid from "@/components/sections/workgrid";
import CTASection from "@/components/sections/CTSsection";
import { getProjectCategories, getProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Works",
  description:
    "Portfolio proyek PT Algoritma Cipta Media: website, branding, digital marketing, videography, dan AI content.",
};

export default async function WorksPage() {
  const [projects, categories] = await Promise.all([getProjects(), getProjectCategories()]);
  if (projects.length === 0) notFound();

  return (
    <main id="main">
      <PageHero
        eyebrow="Works"
        title="Selected projects, crafted with care."
        description="Kumpulan proyek yang kami kerjakan. Pilih kategori untuk menyaring."
      />
      <WorksGrid projects={projects} categories={categories} />
      <CTASection />
    </main>
  );
}