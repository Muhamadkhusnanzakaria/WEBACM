
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, LoaderCircle } from "lucide-react";

export default function DeletePortfolioButton({
  slug,
}: {
  slug: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    const confirmed = window.confirm(
      "Yakin ingin menghapus project ini? Data yang dihapus tidak dapat dikembalikan."
    );

    if (!confirmed) return;

    setLoading(true);

    try {
      const response = await fetch(
        `/api/admin/portfolio/${encodeURIComponent(slug)}`,
        { method: "DELETE" }
      );

      const result = await response.json();

      if (!response.ok) {
        window.alert(result.message || "Gagal menghapus project.");
        return;
      }

      window.alert("Project berhasil dihapus.");
      router.refresh();
    } catch {
      window.alert("Tidak dapat terhubung ke server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={loading}
      className="inline-flex items-center gap-2 text-sm text-red-400 transition hover:text-red-300 disabled:opacity-50"
    >
      {loading ? (
        <LoaderCircle size={15} className="animate-spin" />
      ) : (
        <Trash2 size={15} />
      )}
      {loading ? "Menghapus..." : "Hapus"}
    </button>
  );
}
