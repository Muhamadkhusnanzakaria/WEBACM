import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/sections/pagehero";
import CTASection from "@/components/sections/CTSsection";
import ArticleCard from "@/components/cards/articlescard";
import Reveal from "@/components/animations/reveal";
import { getArticleBySlug, getArticleSlugs, getRelatedArticles } from "@/lib/content";
import { imagePath } from "@/lib/assets";
import { formatDate } from "@/lib/formats";

type Params = { slug: string };

export async function generateStaticParams() {
  const slugs = await getArticleSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return {};
  return { title: article.title, description: article.excerpt };
}

export default async function ArticleDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const related = await getRelatedArticles(article, 3);
  const meta = [formatDate(article.date), article.author, article.readTime].filter(Boolean);

  return (
    <main id="main">
      <PageHero eyebrow={article.category} title={article.title} description={article.excerpt}>
        {meta.length > 0 && <p className="text-sm text-muted">{meta.join("  /  ")}</p>}
      </PageHero>

      {article.cover && (
        <section className="container-acm pb-16 md:pb-24">
          <div className="relative aspect-video overflow-hidden bg-charcoal-elevated">
            <Image
              src={imagePath("insights", article.cover)}
              alt={article.title}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </section>
      )}

      <section className="container-acm pb-24 md:pb-32">
        {article.body.length > 0 && (
          <article className="mx-auto max-w-3xl space-y-6 text-lg leading-relaxed">
            {article.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </article>
        )}
        <div className="mx-auto mt-12 max-w-3xl">
          <Link
            href="/insights"
            className="font-heading text-sm uppercase tracking-wide text-lime underline-offset-4 hover:underline"
          >
            &larr; Semua artikel
          </Link>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-space">
          <div className="container-acm">
            <Reveal>
              <p className="text-eyebrow text-lime">Related Articles</p>
            </Reveal>
            <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {related.map((a) => (
                <Reveal key={a.slug}>
                  <ArticleCard article={a} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />
    </main>
  );
}