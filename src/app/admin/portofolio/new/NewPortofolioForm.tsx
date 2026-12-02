
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, LoaderCircle } from "lucide-react";

export default function NewPortfolioForm() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({
    title: "",
    client: "",
    category: "Website",
    year: new Date().getFullYear().toString(),
    summary: "",
    background: "",
    challenge: "",
    solution: "",
    deliverables: "",
  });

  function updateField(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/admin/portfolio", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          deliverables: form.deliverables
            .split("\n")
            .map((item) => item.trim())
            .filter(Boolean),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setMessage(result.message || "Gagal menyimpan project.");
        return;
      }

      router.push("/admin/portfolio");
      router.refresh();
    } catch {
      setMessage("Tidak dapat terhubung ke server.");
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "mt-2 w-full rounded-lg border border-white/10 bg-[#111318] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/20 focus:border-[#35b8d8]";

  const labelClass = "text-sm font-medium text-white/70";

  return (
    <main className="min-h-screen bg-[#111318] px-5 py-8 text-white md:px-10">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/admin/portfolio"
          className="mb-8 inline-flex items-center gap-2 text-sm text-white/50 hover:text-white"
        >
          <ArrowLeft size={16} />
          Kembali ke Portfolio
        </Link>

        <header className="mb-8">
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#35b8d8]">
            PORTFOLIO MANAGEMENT
          </p>
          <h1 className="text-3xl font-semibold">Tambah Project</h1>
          <p className="mt-2 text-sm text-white/40">
            Masukkan informasi project baru ke dalam portfolio ACM.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="space-y-7 rounded-xl border border-white/10 bg-[#1a1d24] p-6 md:p-8"
        >
          <section>
            <h2 className="mb-5 font-semibold">Informasi Project</h2>

            <div className="grid gap-5 md:grid-cols-2">
              <label className={labelClass}>
                Nama Project *
                <input
                  required
                  name="title"
                  value={form.title}
                  onChange={updateField}
                  placeholder="Contoh: Website Company Profile"
                  className={inputClass}
                />
              </label>

              <label className={labelClass}>
                Nama Klien *
                <input
                  required
                  name="client"
                  value={form.client}
                  onChange={updateField}
                  placeholder="Nama perusahaan atau klien"
                  className={inputClass}
                />
              </label>

              <label className={labelClass}>
                Kategori *
                <select
                  name="category"
                  value={form.category}
                  onChange={updateField}
                  className={inputClass}
                >
                  <option>Website</option>
                  <option>Branding</option>
                  <option>Digital Marketing</option>
                  <option>Videography</option>
                  <option>AI Content</option>
                </select>
              </label>

              <label className={labelClass}>
                Tahun *
                <input
                  required
                  name="year"
                  value={form.year}
                  onChange={updateField}
                  placeholder="2026"
                  className={inputClass}
                />
              </label>
            </div>
          </section>

          <section>
            <h2 className="mb-5 font-semibold">Deskripsi Project</h2>

            <div className="space-y-5">
              <label className={labelClass}>
                Ringkasan *
                <textarea
                  required
                  name="summary"
                  value={form.summary}
                  onChange={updateField}
                  rows={3}
                  placeholder="Jelaskan project secara singkat..."
                  className={inputClass}
                />
              </label>

              <label className={labelClass}>
                Background
                <textarea
                  name="background"
                  value={form.background}
                  onChange={updateField}
                  rows={3}
                  placeholder="Latar belakang project..."
                  className={inputClass}
                />
              </label>

              <label className={labelClass}>
                Challenge
                <textarea
                  name="challenge"
                  value={form.challenge}
                  onChange={updateField}
                  rows={3}
                  placeholder="Tantangan yang dihadapi..."
                  className={inputClass}
                />
              </label>

              <label className={labelClass}>
                Solution
                <textarea
                  name="solution"
                  value={form.solution}
                  onChange={updateField}
                  rows={3}
                  placeholder="Solusi yang diberikan ACM..."
                  className={inputClass}
                />
              </label>

              <label className={labelClass}>
                Deliverables
                <textarea
                  name="deliverables"
                  value={form.deliverables}
                  onChange={updateField}
                  rows={4}
                  placeholder={"Website Development\nUI/UX Design\nSEO Optimization"}
                  className={inputClass}
                />
                <span className="mt-2 block text-xs text-white/30">
                  Satu deliverable per baris.
                </span>
              </label>
            </div>
          </section>

          {message && (
            <div
              role="alert"
              className="rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300"
            >
              {message}
            </div>
          )}

          <div className="flex flex-wrap justify-end gap-3 border-t border-white/10 pt-6">
            <Link
              href="/admin/portfolio"
              className="rounded-lg border border-white/10 px-5 py-3 text-sm text-white/60 hover:bg-white/5"
            >
              Batal
            </Link>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-lg bg-[#35b8d8] px-5 py-3 text-sm font-semibold text-[#111318] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <LoaderCircle size={17} className="animate-spin" />
              ) : (
                <Save size={17} />
              )}
              {loading ? "Menyimpan..." : "Simpan Project"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
