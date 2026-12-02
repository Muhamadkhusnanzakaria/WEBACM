
import { connection } from "next/server";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/Auth";
import AdminLogout from "./AdminLogout";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  FileText,
  Layers,
  Mail,
  Settings,
  ArrowUpRight,
  Globe,
  Activity,
  Plus,
} from "lucide-react";

export const instant = false;

const menus = [
  {
    title: "Portofolio",
    description: "Kelola project dan hasil pekerjaan ACM.",
    href: "/admin/portofolio",
    icon: BriefcaseBusiness,
    number: "01",
  },
  {
    title: "Articles",
    description: "Kelola artikel, berita, dan insight perusahaan.",
    href: "/admin/articles",
    icon: FileText,
    number: "02",
  },
  {
    title: "Services",
    description: "Kelola layanan dan informasi jasa ACM.",
    href: "/admin/services",
    icon: Layers,
    number: "03",
  },
  {
    title: "Messages",
    description: "Lihat pesan masuk dari calon klien.",
    href: "/admin/messages",
    icon: Mail,
    number: "04",
  },
  {
    title: "Settings",
    description: "Atur informasi dan profil perusahaan.",
    href: "/admin/settings",
    icon: Settings,
    number: "05",
  },
];

const stats = [
  { label: "Total Portfolio", value: "—", icon: BriefcaseBusiness },
  { label: "Total Articles", value: "—", icon: FileText },
  { label: "Total Services", value: "—", icon: Layers },
  { label: "New Messages", value: "—", icon: Mail },
];

export default async function AdminDashboard() {
  await connection();

  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/admin/login");
  }

  return (
    <main className="min-h-screen bg-[#111318] text-[#f5f5f0]">
      <div className="mx-auto max-w-[1440px] px-5 py-8 md:px-10 lg:px-14">

        {/* HEADER */}
        <header className="mb-12 flex flex-wrap items-center justify-between gap-5 border-b border-white/10 pb-7">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-[#35b8d8]">
              <LayoutDashboard size={15} />
              WEBACM MANAGEMENT
            </div>

            <h1 className="text-3xl font-semibold md:text-4xl">
              Dashboard
            </h1>

            <p className="mt-2 text-sm text-white/45">
              Selamat datang kembali, {session.user.name || "Super Admin"}.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium">
                {session.user.name || "Super Admin"}
              </p>
              <p className="text-xs text-white/40">
                {session.user.email}
              </p>
            </div>

            <AdminLogout />
          </div>
        </header>

        {/* WELCOME BANNER */}
        <section className="relative mb-10 overflow-hidden rounded-2xl border border-white/10 bg-[#1a1d24] p-7 md:p-10">
          <div className="relative z-10 max-w-2xl">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#35b8d8]">
              CONTENT MANAGEMENT SYSTEM
            </span>

            <h2 className="mt-4 text-3xl leading-tight md:text-4xl">
              Manage your digital presence.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-white/50">
              Kelola konten, portfolio, artikel, dan informasi perusahaan
              PT Algoritma Cipta Media melalui satu dashboard.
            </p>

            <a
              href="/"
              target="_blank"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#35b8d8] transition hover:text-white"
            >
              <Globe size={16} />
              Lihat Website
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="pointer-events-none absolute -right-16 -top-28 h-80 w-80 rounded-full border border-[#35b8d8]/10" />
          <div className="pointer-events-none absolute -right-4 -top-16 h-60 w-60 rounded-full border border-[#35b8d8]/10" />
        </section>

        {/* STATISTICS */}
        <section className="mb-12">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">Overview</h2>
              <p className="mt-1 text-xs text-white/40">
                Ringkasan data website.
              </p>
            </div>

            <Activity size={18} className="text-[#35b8d8]" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/10 bg-[#1a1d24] p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-white/45">
                      {stat.label}
                    </span>
                    <Icon size={19} className="text-[#35b8d8]" />
                  </div>

                  <p className="mt-5 text-3xl font-semibold">
                    {stat.value}
                  </p>

                  <p className="mt-2 text-xs text-white/30">
                    Menunggu integrasi database
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* CONTENT MANAGEMENT */}
        <section>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold">
                Content Management
              </h2>
              <p className="mt-1 text-sm text-white/40">
                Pilih bagian website yang ingin kamu kelola.
              </p>
            </div>

            <span className="rounded-full border border-[#35b8d8]/20 bg-[#35b8d8]/10 px-3 py-1.5 text-xs text-[#35b8d8]">
              Super Admin Access
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {menus.map((menu) => {
              const Icon = menu.icon;

              return (
                <a
                  key={menu.title}
                  href={menu.href}
                  className="group rounded-xl border border-white/10 bg-[#1a1d24] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#35b8d8]/50 hover:bg-[#202630]"
                >
                  <div className="mb-7 flex items-center justify-between">
                    <div className="rounded-xl bg-[#35b8d8]/10 p-3 text-[#35b8d8]">
                      <Icon size={23} />
                    </div>

                    <span className="text-xs text-white/25">
                      {menu.number}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">
                      {menu.title}
                    </h3>

                    <ArrowUpRight
                      size={18}
                      className="text-white/30 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#35b8d8]"
                    />
                  </div>

                  <p className="mt-2 text-sm leading-6 text-white/45">
                    {menu.description}
                  </p>
                </a>
              );
            })}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/30">
          <p>© {new Date().getFullYear()} PT Algoritma Cipta Media.</p>
          <p>WEBACM Admin CMS</p>
        </footer>
      </div>
    </main>
  );
}
