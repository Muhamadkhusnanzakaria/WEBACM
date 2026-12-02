
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, LoaderCircle } from "lucide-react";

type Article = {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  featured: boolean;
  body: Array<{
    _type: string;
    children?: Array<{ text?: string }>;
  }>;
};

export default function EditArticleForm({ slug }: { slug: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    title: "",
    excerpt: "",
    category: "",
    date: "",
    readTime: "",
    author: "",
    featured: false,
    body: "",
  });

  useEffect(() => {
    async function loadArticle() {
      try {
        const response = await fetch(
          `/api/admin/articles/${encodeURIComponent(slug)}`
        );
        const data = await response.json();

        if (!response.ok) {
          setMessage(data.message || "Gagal mengambil artikel.");
          return;
        }

        const paragraphs = (data.body || [])
          .map((block: Article["body"][number]) =>
            block.children?.map((child) => child.text || "").join("") || ""
          )
          .filter(Boolean)
          .join("\n\n");

        setForm({
          title: data.title || "",
          excerpt: data.excerpt || "",
          category: data.category || "",
          date: data.date || "",
          readTime: data.readTime || "",
          author: data.author || "",
          featured: Boolean(data.featured),
          body: paragraphs,
        });
      } catch {
        setMessage("Tidak dapat terhubung ke server.");
      } finally {
        setLoading(false);
      }
    }

    loadArticle();
  }, [slug]);

  function update(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value, type } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]:
        type === "checkbox"
          ? (event.target as HTMLInputElement).checked
          : value,
    }));
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const response = await fetch(
        `/api/admin/articles/${encodeURIComponent(slug)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        setMessage(result.message || "Gagal memperbarui artikel.");
        return;
      }

      router.push("/admin/articles");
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
        Memuat artikel...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#111318] px-5 py-8 text-white md:px-10">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/admin/articles"
          className="mb-8 inline-flex items-center gap-2 text-sm text-white/50 hover:text-white"
        >
          <ArrowLeft size={16} /> Kembali ke Articles
        </Link>

        <h1 className="mb-2 text-3xl font-semibold">Edit Artikel</h1>
        <p className="mb-8 text-sm text-white/40">
          Perbarui konten artikel WEBACM.
        </p>

        <form
          onSubmit={submit}
          className="space-y-5 rounded-xl border border-white/10 bg-[#1a1d24] p-6 md:p-8"
        >
          <label className="block text-sm text-white/70">
            Judul *
            <input required name="title" value={form.title} onChange={update} className={inputClass} />
          </label>

          <label className="block text-sm text-white/70">
            Ringkasan *
            <textarea required name="excerpt" rows={3} value={form.excerpt} onChange={update} className={inputClass} />
          </label>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="block text-sm text-white/70">
              Kategori *
              <input required name="category" value={form.category} onChange={update} className={inputClass} />
            </label>

            <label className="block text-sm text-white/70">
              Author *
              <input required name="author" value={form.author} onChange={update} className={inputClass} />
            </label>

            <label className="block text-sm text-white/70">
              Tanggal *
              <input required type="date" name="date" value={form.date} onChange={update} className={inputClass} />
            </label>

            <label className="block text-sm text-white/70">
              Read Time
              <input name="readTime" value={form.readTime} onChange={update} className={inputClass} />
            </label>
          </div>

          <label className="flex items-center gap-3 text-sm text-white/70">
            <input
              type="checkbox"
              name="featured"
              checked={form.featured}
              onChange={update}
              className="h-4 w-4 accent-[#35b8d8]"
            />
            Artikel Featured
          </label>

          <label className="block text-sm text-white/70">
            Isi Artikel *
            <textarea
              required
              name="body"
              rows={12}
              value={form.body}
              onChange={update}
              className={inputClass}
            />
          </label>

          {message && (
            <p role="alert" className="rounded-lg bg-red-500/10 p-4 text-sm text-red-300">
              {message}
            </p>
          )}

          <div className="flex justify-end border-t border-white/10 pt-6">
            <button
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-[#35b8d8] px-5 py-3 text-sm font-semibold text-[#111318] hover:bg-white disabled:opacity-50"
            >
              {saving ? <LoaderCircle size={17} className="animate-spin" /> : <Save size={17} />}
              {saving ? "Menyimpan..." : "Simpan Perubahan"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
