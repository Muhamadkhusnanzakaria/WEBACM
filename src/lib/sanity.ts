import { createClient } from "@sanity/client";
import { cacheLife, cacheTag } from "next/cache";

const projectId = process.env.SANITY_PROJECT_ID;
const dataset = process.env.SANITY_DATASET || "production";

const client = projectId
  ? createClient({
      projectId,
      dataset,
      apiVersion: "2025-01-01",
      useCdn: true,
      perspective: "published",
    })
  : null;

/**
 * Mengambil data dari Sanity (di-cache).
 * Mengembalikan null jika belum dikonfigurasi atau gagal,
 * sehingga pemanggil bisa memakai data lokal sebagai cadangan.
 */
export async function fetchSanity<T>(query: string): Promise<T | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("sanity");

  if (!client) return null;
  try {
    return await client.fetch<T>(query);
  } catch (error) {
    console.error("[sanity] gagal mengambil data:", error);
    return null;
  }
}