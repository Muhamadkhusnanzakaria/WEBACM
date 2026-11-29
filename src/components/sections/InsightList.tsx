"use client";

import { useState } from "react";
import ArticleCard from "@/components/cards/articlescard";
import type { Article } from "@/types";
import { cn } from "@/lib/utils";

export default function InsightsList({
  articles,
  categories,
}: {
  articles: Article[];
  categories: string[];
}) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("All");

  const q = query.trim().toLowerCase();
  const filtering = q !== "" || active !== "All";

  const filtered = articles.filter((a) => {
    const inCategory = active === "All" || a.category === active;
    const inSearch =
      !q || `${a.title} ${a.excerpt} ${a.category}`.toLowerCase().includes(q);
    return inCategory && inSearch;
  });

  // Featured hanya tampil saat tidak sedang mencari atau memfilter
  const featured = filtering ? undefined : articles.find((a) => a.featured);
  const rest = featured
    ? filtered.filter((a) => a.slug !== featured.slug)
    : filtered;

  return (
    <section className="container-acm pb-24 md:pb-32">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div
          role="group"
          aria-label="Filter kategori"
          className="flex flex-wrap gap-2"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={active === cat}
              onClick={() => setActive(cat)}
              className={cn(
                "rounded-full border px-5 py-2 font-heading text-xs uppercase tracking-wide transition-colors",
                active === cat
                  ? "border-lime bg-lime text-charcoal"
                  : "border-line text-offwhite hover:border-lime hover:text-lime",
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="md:w-72">
          <label htmlFor="insight-search" className="sr-only">
            Cari artikel
          </label>
          <input
            id="insight-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari artikel..."
            autoComplete="off"
            className="w-full border-b border-line bg-transparent py-3 text-lg outline-none transition-colors placeholder:text-muted/50 focus:border-lime"
          />
        </div>
      </div>

      <p aria-live="polite" className="mt-6 text-sm text-muted">
        {filtering ? `${filtered.length} artikel ditemukan` : ""}
      </p>

      {featured && (
        <div className="animate-fade-up mt-10">
          <p className="text-eyebrow mb-6 text-muted">Featured</p>
          <ArticleCard article={featured} large />
        </div>
      )}

      {filtered.length === 0 ? (
        <p className="mt-16 text-muted">
          Tidak ada artikel yang cocok. Coba kata kunci atau kategori lain.
        </p>
      ) : (
        rest.length > 0 && (
          <div className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((article, i) => (
              <div
                key={`${active}-${article.slug}`}
                className="animate-fade-up"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <ArticleCard article={article} />
              </div>
            ))}
          </div>
        )
      )}
    </section>
  );
}
