import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/sections/pagehero";
import InsightsList from "@/components/sections/InsightList";
import CTASection from "@/components/sections/CTSsection";
import { getArticleCategories, getArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Artikel dan wawasan seputar digital marketing, website, branding, videografi, dan konten AI dari PT Algoritma Cipta Media.",
};

export default async function InsightsPage() {
  const [articles, categories] = await Promise.all([getArticles(), getArticleCategories()]);
  if (articles.length === 0) notFound();

  return (
    <main id="main">
      <PageHero
        eyebrow="Insights"
        title="Ideas worth sharing."
        description="Wawasan dan catatan dari dunia kreatif dan teknologi digital."
      />
      <InsightsList articles={articles} categories={categories} />
      <CTASection />
    </main>
  );
}