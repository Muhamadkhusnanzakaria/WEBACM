
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, LoaderCircle } from "lucide-react";

export default function NewServiceForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    title: "",
    shortDescription: "",
    description: "",
    problems: "",
    scope: "",
    process: "",
    deliverables: "",
  });

  const inputClass =
    "mt-2 w-full rounded-lg border border-white/10 bg-[#111318] px-4 py-3 text-sm text-white outline-none focus:border-[#35b8d8]";

  function update(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/admin/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok) {
        setMessage(result.message || "Gagal menyimpan layanan.");
        return;
      }

      router.push("/admin/services");
      router.refresh();
    } catch {
      setMessage("Tidak dapat terhubung ke server.");
    } finally {
      setLoading(false);
    }
  }

  const fields = [
    {
      name: "problems",
      label: "Problems",
      placeholder: "Masalah yang dihadapi klien, satu per baris",
    },
    {
      name: "scope",
      label: "Scope",
      placeholder: "Ruang lingkup pekerjaan, satu per baris",
    },
    {
      name: "process",
      label: "Process",
      placeholder: "Tahapan pengerjaan, satu per baris",
    },
    {
      name: "deliverables",
      label: "Deliverables",
      placeholder: "Hasil pekerjaan, satu per baris",
    },
  ];

  return (
    <main className="min-h-screen bg-[#111318] px-5 py-8 text-white md:px-10">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/admin/services"
          className="mb-8 inline-flex items-center gap-2 text-sm text-white/50 hover:text-white"
        >
          <ArrowLeft size={16} />
          Kembali ke Services
        </Link>

        <h1 className="text-3xl font-semibold">Tambah Layanan</h1>
        <p className="mb-8 mt-2 text-sm text-white/40">
          Masukkan informasi layanan baru ACM.
        </p>

        <form
          onSubmit={submit}
          className="space-y-6 rounded-xl border border-white/10 bg-[#1a1d24] p-6 md:p-8"
        >
          <label className="block text-sm text-white/70">
            Nama Layanan *
            <input
              required
              name="title"
              value={form.title}
              onChange={update}
              placeholder="Contoh: Website Development"
              className={inputClass}
            />
          </label>

          <label className="block text-sm text-white/70">
            Short Description *
            <textarea
              required
              name="shortDescription"
              rows={2}
              value={form.shortDescription}
              onChange={update}
              className={inputClass}
            />
          </label>

          <label className="block text-sm text-white/70">
            Description *
            <textarea
              required
              name="description"
              rows={5}
              value={form.description}
              onChange={update}
              className={inputClass}
            />
          </label>

          {fields.map((field) => (
            <label key={field.name} className="block text-sm text-white/70">
              {field.label}
              <textarea
                name={field.name}
                rows={4}
                value={form[field.name as keyof typeof form]}
                onChange={update}
                placeholder={field.placeholder}
                className={inputClass}
              />
            </label>
          ))}

          <p className="text-xs leading-6 text-white/30">
            Untuk Problems, Scope, Process, dan Deliverables, masukkan satu
            item pada setiap baris.
          </p>

          {message && (
            <p role="alert" className="rounded-lg bg-red-500/10 p-4 text-sm text-red-300">
              {message}
            </p>
          )}

          <div className="flex justify-end border-t border-white/10 pt-6">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-lg bg-[#35b8d8] px-5 py-3 text-sm font-semibold text-[#111318] hover:bg-white disabled:opacity-50"
            >
              {loading ? (
                <LoaderCircle size={17} className="animate-spin" />
              ) : (
                <Save size={17} />
              )}
              {loading ? "Menyimpan..." : "Simpan Layanan"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
