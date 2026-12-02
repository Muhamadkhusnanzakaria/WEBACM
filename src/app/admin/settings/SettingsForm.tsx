
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Save, Building2, Phone, Share2, Search, Loader2 } from "lucide-react";

type Settings = {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  url: string;
  contact: {
    email: string;
    phone: string;
    whatsapp: string;
    address: string;
  };
  social: {
    instagram: string;
    linkedin: string;
    tiktok: string;
    youtube: string;
  };
  seo: {
    title: string;
    description: string;
    image: string;
  };
};

const tabs = [
  { id: "company", label: "Perusahaan", icon: Building2 },
  { id: "contact", label: "Kontak", icon: Phone },
  { id: "social", label: "Sosial Media", icon: Share2 },
  { id: "seo", label: "SEO Website", icon: Search },
];

export default function SettingsForm() {
  const [tab, setTab] = useState("company");
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    fetch("/api/admin/settings", { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) throw new Error("Gagal mengambil pengaturan.");
        const data = await res.json();
        setSettings(data.settings);
      })
      .catch(() => setNotice("Gagal memuat pengaturan. Periksa koneksi Sanity."))
      .finally(() => setLoading(false));
  }, []);

  function update(field: string, value: string) {
    setSettings((current) => {
      if (!current) return current;
      const parts = field.split(".");
      if (parts.length === 1) {
        return { ...current, [field]: value };
      }
      const [group, key] = parts;
      return {
        ...current,
        [group]: {
          ...current[group as keyof Settings] as object,
          [key]: value,
        },
      };
    });
  }

  async function save() {
    if (!settings) return;
    setSaving(true);
    setNotice("");

    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal menyimpan.");

      setNotice("Pengaturan berhasil disimpan.");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Terjadi kesalahan.");
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    "mt-2 w-full rounded-lg border border-white/10 bg-[#111318] px-4 py-3 text-sm text-white outline-none transition focus:border-[#43B5D5]";

  function Field({
    label,
    value,
    field,
    multiline = false,
  }: {
    label: string;
    value: string;
    field: string;
    multiline?: boolean;
  }) {
    return (
      <label className="block">
        <span className="text-sm text-white/65">{label}</span>
        {multiline ? (
          <textarea
            rows={4}
            value={value || ""}
            onChange={(e) => update(field, e.target.value)}
            className={inputClass}
          />
        ) : (
          <input
            value={value || ""}
            onChange={(e) => update(field, e.target.value)}
            className={inputClass}
          />
        )}
      </label>
    );
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-[#111318] p-8 text-white">
        Memuat pengaturan...
      </main>
    );
  }

  if (!settings) {
    return (
      <main className="min-h-screen bg-[#111318] p-8 text-white">
        {notice || "Pengaturan tidak tersedia."}
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#111318] p-5 text-white md:p-8">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/admin"
          className="mb-7 inline-flex items-center gap-2 text-sm text-white/50 hover:text-white"
        >
          <ArrowLeft size={16} /> Kembali ke Dashboard
        </Link>

        <div className="mb-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#43B5D5]">
            Website Configuration
          </p>
          <h1 className="text-3xl font-semibold">Settings</h1>
          <p className="mt-2 text-sm text-white/40">
            Kelola informasi dan konfigurasi website WEBACM.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-[210px_1fr]">
          <nav className="flex gap-2 overflow-x-auto md:flex-col">
            {tabs.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id)}
                  className={`flex shrink-0 items-center gap-3 rounded-lg px-4 py-3 text-left text-sm transition ${
                    tab === item.id
                      ? "bg-[#196F91] text-white"
                      : "bg-[#191C23] text-white/50 hover:text-white"
                  }`}
                >
                  <Icon size={17} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <section className="rounded-xl border border-white/10 bg-[#191C23] p-5 md:p-7">
            {tab === "company" && (
              <div className="space-y-5">
                <h2 className="text-lg font-semibold">Informasi Perusahaan</h2>
                <Field label="Nama Perusahaan" field="name" value={settings.name} />
                <Field label="Nama Singkat" field="shortName" value={settings.shortName} />
                <Field label="Tagline" field="tagline" value={settings.tagline} />
                <Field label="Deskripsi Perusahaan" field="description" value={settings.description} multiline />
                <Field label="URL Website" field="url" value={settings.url} />
              </div>
            )}

            {tab === "contact" && (
              <div className="space-y-5">
                <h2 className="text-lg font-semibold">Informasi Kontak</h2>
                <Field label="Email" field="contact.email" value={settings.contact.email} />
                <Field label="Nomor Telepon" field="contact.phone" value={settings.contact.phone} />
                <Field label="WhatsApp (format internasional)" field="contact.whatsapp" value={settings.contact.whatsapp} />
                <Field label="Alamat" field="contact.address" value={settings.contact.address} multiline />
              </div>
            )}

            {tab === "social" && (
              <div className="space-y-5">
                <h2 className="text-lg font-semibold">Social Media</h2>
                <Field label="Instagram URL" field="social.instagram" value={settings.social.instagram} />
                <Field label="LinkedIn URL" field="social.linkedin" value={settings.social.linkedin} />
                <Field label="TikTok URL" field="social.tiktok" value={settings.social.tiktok} />
                <Field label="YouTube URL" field="social.youtube" value={settings.social.youtube} />
              </div>
            )}

            {tab === "seo" && (
              <div className="space-y-5">
                <h2 className="text-lg font-semibold">SEO Website</h2>
                <Field label="SEO Title" field="seo.title" value={settings.seo.title} />
                <Field label="Meta Description" field="seo.description" value={settings.seo.description} multiline />
                <Field label="SEO Image URL" field="seo.image" value={settings.seo.image} />
              </div>
            )}

            <div className="mt-8 border-t border-white/10 pt-5">
              {notice && (
                <p className="mb-4 text-sm text-[#65C7E5]">{notice}</p>
              )}
              <button
                onClick={save}
                disabled={saving}
                className="flex items-center gap-2 rounded-lg bg-[#196F91] px-5 py-3 text-sm font-medium transition hover:bg-[#2185AA] disabled:opacity-50"
              >
                {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                {saving ? "Menyimpan..." : "Simpan Pengaturan"}
              </button>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
