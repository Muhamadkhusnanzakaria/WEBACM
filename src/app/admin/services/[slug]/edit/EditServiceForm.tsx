
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, LoaderCircle } from "lucide-react";

type ServiceData = {
  title: string;
  shortDescription: string;
  description: string;
  problems?: string[];
  scope?: string[];
  process?: string[];
  deliverables?: string[];
};

const initialForm = {
  title: "",
  shortDescription: "",
  description: "",
  problems: "",
  scope: "",
  process: "",
  deliverables: "",
};

export default function EditServiceForm({ slug }: { slug: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    async function loadService() {
      try {
        const response = await fetch(
          `/api/admin/services/${encodeURIComponent(slug)}`
        );

        const data: ServiceData = await response.json();

        if (!response.ok) {
          setMessage("Gagal mengambil data layanan.");
          return;
        }

        setForm({
          title: data.title || "",
          shortDescription: data.shortDescription || "",
          description: data.description || "",
          problems: (data.problems || []).join("\n"),
          scope: (data.scope || []).join("\n"),
          process: (data.process || []).join("\n"),
          deliverables: (data.deliverables || []).join("\n"),
        });
      } catch {
        setMessage("Tidak dapat terhubung ke server.");
      } finally {
        setLoading(false);
      }
    }

    loadService();
  }, [slug]);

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
    setSaving(true);
    setMessage("");

    try {
      const response = await fetch(
        `/api/admin/services/${encodeURIComponent(slug)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        setMessage(result.message || "Gagal memperbarui layanan.");
        return;
      }

      router.push("/admin/services");
      router.refresh();
    } catch {
      setMessage("Tidak dapat terhubung ke server.");
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    "mt-2 w-full rounded-lg border border-white/10 bg-[#111318] px-4 py-3 text-sm text-white outline-none focus:border-[#35b8d8]";

  if (loading) {
    return (
      <main className="min-h-screen bg-[#111318] p-10 text-white">
        Memuat data layanan...
      </main>
    );
  }

  const fields = [
    { name: "problems", label: "Problems" },
    { name: "scope", label: "Scope" },
    { name: "process", label: "Process" },
    { name: "deliverables", label: "Deliverables" },
  ] as const;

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

        <h1 className="text-3xl font-semibold">Edit Layanan</h1>
        <p className="mb-8 mt-2 text-sm text-white/40">
          Perbarui informasi layanan ACM.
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
                value={form[field.name]}
                onChange={update}
                className={inputClass}
              />
              <span className="mt-1 block text-xs text-white/30">
                Satu item per baris.
              </span>
            </label>
          ))}

          {message && (
            <p role="alert" className="rounded-lg bg-red-500/10 p-4 text-sm text-red-300">
              {message}
            </p>
          )}

          <div className="flex justify-end border-t border-white/10 pt-6">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-[#35b8d8] px-5 py-3 text-sm font-semibold text-[#111318] hover:bg-white disabled:opacity-50"
            >
              {saving ? (
                <LoaderCircle size={17} className="animate-spin" />
              ) : (
                <Save size={17} />
              )}
              {saving ? "Menyimpan..." : "Simpan Perubahan"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
