import { company } from "@/data/company";

export const siteUrl = (process.env.SITE_URL || company.url).replace(/\/$/, "");

/** Isi ALLOW_INDEXING=false di lingkungan uji (subdomain) agar tidak diindeks Google. */
export const indexingAllowed = process.env.ALLOW_INDEXING !== "false";