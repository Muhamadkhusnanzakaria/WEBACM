import { connection } from "next/server";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { authOptions } from "@/lib/Auth";
import { getArticles } from "@/lib/content";
import { ArrowLeft, Plus, FileText, Star } from "lucide-react";
import DeleteArticleButton from "./DeleteArticleButton";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default async function ArticlesAdminPage() {
  await connection();

  const session = await getServerSession(authOptions);

  if (!session?.user) redirect("/admin/login");

  const articles = await getArticles();

  return (
    <main className="min-h-screen bg-[#111318] px-5 py-8 text-white md:px-10">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/admin"
          className="mb-8 inline-flex items-center gap-2 text-sm text-white/50 hover:text-white"
        >
          <ArrowLeft size={16} />
          Dashboard
        </Link>

        <header className="mb-10 flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#35b8d8]">
              CONTENT MANAGEMENT
            </p>
            <h1 className="text-3xl font-semibold">Articles</h1>
            <p className="mt-2 text-sm text-white/40">
              Kelola artikel dan insight perusahaan ACM.
            </p>
          </div>

          <Link
            href="/admin/articles/new"
            className="inline-flex items-center gap-2 rounded-lg bg-[#35b8d8] px-5 py-3 text-sm font-semibold text-[#111318] hover:bg-white"
          >
            <Plus size={17} />
            Tambah Artikel
          </Link>
        </header>

        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-[#1a1d24] p-5">
            <p className="text-sm text-white/45">Total Artikel</p>
            <p className="mt-3 text-3xl font-semibold">{articles.length}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#1a1d24] p-5">
            <p className="text-sm text-white/45">Featured</p>
            <p className="mt-3 text-3xl font-semibold">
              {articles.filter((article) => article.featured).length}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#1a1d24] p-5">
            <p className="text-sm text-white/45">Kategori</p>
            <p className="mt-3 text-3xl font-semibold">
              {new Set(articles.map((article) => article.category)).size}
            </p>
          </div>
        </div>

        <section className="overflow-hidden rounded-xl border border-white/10 bg-[#1a1d24]">
          <div className="border-b border-white/10 px-6 py-5">
            <h2 className="font-semibold">Daftar Artikel</h2>
            <p className="mt-1 text-xs text-white/40">
              Artikel yang tersedia di website.
            </p>
          </div>

          {articles.length === 0 ? (
            <div className="px-6 py-20 text-center">
              <FileText size={36} className="mx-auto mb-4 text-white/20" />
              <p>Belum ada artikel.</p>
            </div>
          ) : (
            <div className="divide-y divide-white/10">
              {articles.map((article) => (
                <article
                  key={article.slug}
                  className="flex flex-wrap items-center justify-between gap-4 p-6 hover:bg-white/[0.02]"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold">{article.title}</h3>
                      {article.featured && (
                        <span className="inline-flex items-center gap-1 text-xs text-amber-400">
                          <Star size={12} /> Featured
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm text-white/40">
                      {article.author || "Tanpa author"} · {article.date}
                    </p>
                    <span className="mt-3 inline-block rounded-full bg-[#35b8d8]/10 px-3 py-1 text-xs text-[#35b8d8]">
                      {article.category}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <Link
                      href={`/admin/articles/${encodeURIComponent(article.slug)}/edit`}
                      className="text-sm text-[#35b8d8] hover:text-white"
                    >
                      Edit
                    </Link>

                    <DeleteArticleButton slug={article.slug} />

                    <Link
                      href={`/insights/${article.slug}`}
                      target="_blank"
                      className="text-sm text-white/50 hover:text-[#35b8d8]"
                    >
                      Lihat ↗
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
