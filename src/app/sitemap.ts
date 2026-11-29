import type { MetadataRoute } from "next";
import { getArticles, getProjects, getServices } from "@/lib/content";
import { siteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, projects, articles] = await Promise.all([
    getServices(),
    getProjects(),
    getArticles(),
  ]);

  const pages = ["", "/about", "/services", "/pricing", "/contact"];
  if (projects.length > 0) pages.push("/works");
  if (articles.length > 0) pages.push("/insights");

  return [
    ...pages.map((path) => ({ url: `${siteUrl}${path}` })),
    ...services.map((s) => ({ url: `${siteUrl}/services/${s.slug}` })),
    ...projects.map((p) => ({ url: `${siteUrl}/works/${p.slug}` })),
    ...articles.map((a) => ({ url: `${siteUrl}/insights/${a.slug}` })),
  ];
}