import { connection } from "next/server";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { authOptions } from "@/lib/Auth";
import { getProjects } from "@/lib/content";
import { ArrowLeft, Plus, BriefcaseBusiness, ExternalLink } from "lucide-react";
import DeletePortfolioButton from "./DeletePortofolioButton";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default async function PortfolioAdminPage() {
  await connection();

  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/admin/login");
  }

  const projects = await getProjects();

  return (
    <main className="min-h-screen bg-[#111318] px-5 py-8 text-[#f5f5f0] md:px-10">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/admin"
          className="mb-8 inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-white"
        >
          <ArrowLeft size={16} />
          Kembali ke Dashboard
        </Link>

        <header className="mb-10 flex flex-wrap items-center justify-between gap-5">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#35b8d8]">
              <BriefcaseBusiness size={15} />
              CONTENT MANAGEMENT
            </div>

            <h1 className="text-3xl font-semibold">Portfolio</h1>

            <p className="mt-2 text-sm text-white/40">
              Kelola project dan hasil pekerjaan PT Algoritma Cipta Media.
            </p>
          </div>

          <Link
            href="/admin/portfolio/new"
            className="inline-flex items-center gap-2 rounded-lg bg-[#35b8d8] px-5 py-3 text-sm font-semibold text-[#111318] transition hover:bg-white"
          >
            <Plus size={17} />
            Tambah Project
          </Link>
        </header>

        <section className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-[#1a1d24] p-5">
            <p className="text-sm text-white/45">Total Portfolio</p>
            <p className="mt-3 text-3xl font-semibold">{projects.length}</p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#1a1d24] p-5">
            <p className="text-sm text-white/45">Kategori</p>
            <p className="mt-3 text-3xl font-semibold">
              {new Set(projects.map((p) => p.category)).size}
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#1a1d24] p-5">
            <p className="text-sm text-white/45">Sumber Data</p>
            <p className="mt-3 text-lg font-semibold">Sanity / Lokal</p>
          </div>
        </section>

        <section className="overflow-hidden rounded-xl border border-white/10 bg-[#1a1d24]">
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
            <div>
              <h2 className="font-semibold">Daftar Project</h2>
              <p className="mt-1 text-xs text-white/40">
                Portfolio yang tersedia pada website.
              </p>
            </div>

            <span className="text-xs text-white/40">
              {projects.length} project
            </span>
          </div>

          {projects.length === 0 ? (
            <div className="px-6 py-20 text-center">
              <BriefcaseBusiness
                size={36}
                className="mx-auto mb-4 text-white/20"
              />
              <p className="font-medium">Belum ada project</p>
              <p className="mt-2 text-sm text-white/40">
                Project akan muncul di sini setelah tersedia.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-white/10">
              {projects.map((project) => (
                <article
                  key={project.slug}
                  className="flex flex-col gap-5 p-5 transition hover:bg-white/[0.02] sm:flex-row sm:items-center"
                >
                  <div className="relative h-24 w-full shrink-0 overflow-hidden rounded-lg bg-white/5 sm:w-36">
                    {project.cover ? (
                      <Image
                        src={project.cover}
                        alt={project.title}
                        fill
                        sizes="144px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-white/20">
                        <BriefcaseBusiness size={28} />
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold">{project.title}</h3>

                    <p className="mt-1 text-sm text-white/40">
                      {project.client || "Klien tidak dicantumkan"}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="rounded-full bg-[#35b8d8]/10 px-3 py-1 text-xs text-[#35b8d8]">
                        {project.category}
                      </span>

                      <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-white/50">
                        {project.year}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <Link
                      href={`/admin/portfolio/${encodeURIComponent(project.slug)}/edit`}
                      className="text-sm text-[#35b8d8] transition hover:text-white"
                    >
                      Edit
                    </Link>

                    <DeletePortfolioButton slug={project.slug} />

                    <Link
                      href={`/works/${project.slug}`}
                      target="_blank"
                      className="inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-[#35b8d8]"
                    >
                      Lihat
                      <ExternalLink size={15} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <p className="mt-5 text-xs leading-6 text-white/30">
          Saat ini halaman ini menampilkan data portfolio dari sumber konten
          website. Fitur tambah, edit, dan hapus akan diaktifkan setelah
          integrasi penulisan data Sanity selesai.
        </p>
      </div>
    </main>
  );
}
