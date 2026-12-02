import { connection } from "next/server";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { authOptions } from "@/lib/Auth";
import { getServices } from "@/lib/content";
import DeleteServiceButton from "./DeleteServiceButton";
import { ArrowLeft, Plus, Layers, ArrowUpRight } from "lucide-react";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default async function ServicesAdminPage() {
  await connection();

  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/admin/login");

  const services = await getServices();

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
            <h1 className="text-3xl font-semibold">Services</h1>
            <p className="mt-2 text-sm text-white/40">
              Kelola layanan digital PT Algoritma Cipta Media.
            </p>
          </div>

          <Link
            href="/admin/services/new"
            className="inline-flex items-center gap-2 rounded-lg bg-[#35b8d8] px-5 py-3 text-sm font-semibold text-[#111318] hover:bg-white"
          >
            <Plus size={17} />
            Tambah Layanan
          </Link>
        </header>

        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-[#1a1d24] p-5">
            <p className="text-sm text-white/45">Total Layanan</p>
            <p className="mt-3 text-3xl font-semibold">{services.length}</p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#1a1d24] p-5">
            <p className="text-sm text-white/45">Status</p>
            <p className="mt-3 text-lg font-semibold">Terdaftar</p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#1a1d24] p-5">
            <p className="text-sm text-white/45">CMS</p>
            <p className="mt-3 text-lg font-semibold">Sanity</p>
          </div>
        </div>

        <section className="overflow-hidden rounded-xl border border-white/10 bg-[#1a1d24]">
          <div className="border-b border-white/10 px-6 py-5">
            <h2 className="font-semibold">Daftar Layanan</h2>
            <p className="mt-1 text-xs text-white/40">
              Informasi layanan yang ditampilkan pada website.
            </p>
          </div>

          {services.length === 0 ? (
            <div className="px-6 py-20 text-center">
              <Layers size={36} className="mx-auto mb-4 text-white/20" />
              <p className="font-medium">Belum ada layanan</p>
              <p className="mt-2 text-sm text-white/40">
                Tambahkan layanan pertama ACM.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-white/10">
              {services.map((service) => (
                <article
                  key={service.slug}
                  className="flex flex-wrap items-center justify-between gap-5 p-6 hover:bg-white/[0.02]"
                >
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold">{service.title}</h3>
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-white/40">
                      {service.shortDescription}
                    </p>
                    <p className="mt-2 text-xs text-white/25">
                      /services/{service.slug}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <Link
                      href={`/admin/services/${encodeURIComponent(service.slug)}/edit`}
                      className="text-sm text-[#35b8d8] hover:text-white"
                    >
                      Edit
                    </Link>

                    <DeleteServiceButton slug={service.slug} />

                    <Link
                      href={`/services/${service.slug}`}
                      target="_blank"
                      className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-[#35b8d8]"
                    >
                      Lihat
                      <ArrowUpRight size={15} />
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
