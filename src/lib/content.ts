import { fetchSanity } from "@/lib/sanity";
import { about as localAbout, values as localValues } from "@/data/about";
import { articles as localArticles } from "@/data/articels";
import { projectCategories, projects as localProjects } from "@/data/project";
import { services as localServices } from "@/data/service";
import { testimonials as localTestimonials } from "@/data/testimonial";
import type {
  Article,
  Project,
  ProjectCategory,
  Service,
  TeamMember,
  Testimonial,
} from "@/types";

/**
 * SATU-SATUNYA pintu pembacaan konten.
 * Sumber utama: Sanity. Jika Sanity kosong atau gagal diakses,
 * dipakai data lokal di src/data. Entri lokal bertanda placeholder
 * TIDAK dianggap konten publik.
 */

/* ---------- Query GROQ ---------- */

const SERVICES_QUERY = `*[_type == "service" && defined(slug.current)] | order(order asc) {
  "slug": slug.current,
  title,
  shortDescription,
  description,
  "problems": coalesce(problems, []),
  "scope": coalesce(scope, []),
  "process": coalesce(process[]{ title, "description": coalesce(description, "") }, []),
  "deliverables": coalesce(deliverables, [])
}`;

const PROJECTS_QUERY = `*[_type == "project" && defined(slug.current)] | order(year desc) {
  "slug": slug.current,
  title,
  client,
  category,
  year,
  summary,
  "background": coalesce(background, ""),
  "challenge": coalesce(challenge, ""),
  "solution": coalesce(solution, ""),
  "deliverables": coalesce(deliverables, []),
  "serviceSlugs": coalesce(services[]->slug.current, []),
  "cover": cover.asset->url,
  "video": previewClip.asset->url,
  videoUrl,
  "gallery": coalesce(gallery[defined(asset)]{ "src": asset->url, "alt": coalesce(alt, "") }, [])
}`;

const ARTICLES_QUERY = `*[_type == "article" && defined(slug.current)] | order(date desc) {
  "slug": slug.current,
  title,
  excerpt,
  category,
  date,
  readTime,
  author,
  featured,
  "cover": cover.asset->url,
  "body": coalesce(body[_type == "block"]{ "children": children[]{ "text": text } }, [])
}`;

const TESTIMONIALS_QUERY = `*[_type == "testimonial" && clientApproved == true]{
  quote, name, role, company
}`;

const ABOUT_QUERY = `*[_type == "aboutPage"][0]{
  story,
  vision,
  "mission": coalesce(mission, [])
}`;

const TEAM_QUERY = `*[_type == "teamMember"] | order(order asc) {
  name, role, group, bio, "photo": photo.asset->url
}`;

/* ---------- Tipe mentah dari Sanity ---------- */

type RawProject = Omit<Project, "cover" | "video" | "videoUrl" | "poster"> & {
  cover: string | null;
  video: string | null;
  videoUrl: string | null;
};

type RawArticle = Omit<Article, "readTime" | "author" | "cover" | "featured" | "body"> & {
  readTime: string | null;
  author: string | null;
  cover: string | null;
  featured: boolean | null;
  body: { children: { text: string | null }[] | null }[];
};

interface RawAbout {
  story: string | null;
  vision: string | null;
  mission: string[];
}

interface RawMember {
  name: string;
  role: string;
  group: "leadership" | "team";
  bio: string | null;
  photo: string | null;
}

const toMember = ({ name, role, bio, photo }: RawMember): TeamMember => ({
  name,
  role,
  bio: bio ?? undefined,
  photo: photo ?? undefined,
});

/* ---------- Services ---------- */

export async function getServices(): Promise<Service[]> {
  const raw = await fetchSanity<Service[]>(SERVICES_QUERY);
  return raw && raw.length > 0 ? raw : localServices;
}

export async function getServiceBySlug(slug: string): Promise<Service | undefined> {
  const services = await getServices();
  return services.find((s) => s.slug === slug);
}

/* ---------- Projects ---------- */

/** Hanya proyek publik. Kosong jika belum ada proyek asli. */
export async function getProjects(): Promise<Project[]> {
  const raw = await fetchSanity<RawProject[]>(PROJECTS_QUERY);
  if (raw && raw.length > 0) {
    return raw.map(({ cover, video, videoUrl, ...rest }) => ({
      ...rest,
      cover: cover ?? undefined,
      video: video ?? undefined,
      videoUrl: videoUrl ?? undefined,
    }));
  }
  return localProjects.filter((p) => !p.placeholder);
}

/** Untuk generateStaticParams: slug placeholder dipakai bila belum ada proyek asli. */
export async function getProjectSlugs(): Promise<string[]> {
  const projects = await getProjects();
  if (projects.length > 0) return projects.map((p) => p.slug);
  return localProjects.map((p) => p.slug);
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  const projects = await getProjects();
  return projects.find((p) => p.slug === slug);
}

export async function getProjectCategories(): Promise<("All" | ProjectCategory)[]> {
  return projectCategories;
}

export async function getProjectsByService(serviceSlug: string): Promise<Project[]> {
  const projects = await getProjects();
  return projects.filter((p) => p.serviceSlugs.includes(serviceSlug));
}

export async function getRelatedProjects(project: Project, limit = 2): Promise<Project[]> {
  const projects = await getProjects();
  return projects
    .filter((p) => p.slug !== project.slug && p.category === project.category)
    .slice(0, limit);
}

/* ---------- Articles ---------- */

/** Hanya artikel publik. Kosong jika belum ada artikel asli. */
export async function getArticles(): Promise<Article[]> {
  const raw = await fetchSanity<RawArticle[]>(ARTICLES_QUERY);
  if (raw && raw.length > 0) {
    return raw.map(({ readTime, author, cover, featured, body, ...rest }) => ({
      ...rest,
      readTime: readTime ?? undefined,
      author: author ?? undefined,
      cover: cover ?? undefined,
      featured: featured ?? false,
      // Sementara: isi artikel diratakan menjadi paragraf teks biasa
      body: body
        .map((block) => (block.children ?? []).map((c) => c.text ?? "").join(""))
        .filter((paragraph) => paragraph.trim() !== ""),
    }));
  }
  return localArticles.filter((a) => !a.placeholder);
}

/** Untuk generateStaticParams: slug placeholder dipakai bila belum ada artikel asli. */
export async function getArticleSlugs(): Promise<string[]> {
  const articles = await getArticles();
  if (articles.length > 0) return articles.map((a) => a.slug);
  return localArticles.map((a) => a.slug);
}

export async function getArticleBySlug(slug: string): Promise<Article | undefined> {
  const articles = await getArticles();
  return articles.find((a) => a.slug === slug);
}

export async function getArticleCategories(): Promise<string[]> {
  const articles = await getArticles();
  return ["All", ...Array.from(new Set(articles.map((a) => a.category)))];
}

export async function getRelatedArticles(article: Article, limit = 3): Promise<Article[]> {
  const articles = await getArticles();
  const others = articles.filter((a) => a.slug !== article.slug);
  const sameCategory = others.filter((a) => a.category === article.category);
  return (sameCategory.length > 0 ? sameCategory : others).slice(0, limit);
}

/* ---------- Testimonials ---------- */

export async function getTestimonials(): Promise<Testimonial[]> {
  const raw = await fetchSanity<Testimonial[]>(TESTIMONIALS_QUERY);
  // Kosong itu sah (belum ada testimoni yang disetujui); cadangan hanya jika gagal
  return raw ?? localTestimonials;
}

/* ---------- About ---------- */

export async function getAbout() {
  const [page, members] = await Promise.all([
    fetchSanity<RawAbout | null>(ABOUT_QUERY),
    fetchSanity<RawMember[]>(TEAM_QUERY),
  ]);

  const leadership = (members ?? []).filter((m) => m.group === "leadership").map(toMember);
  const team = (members ?? []).filter((m) => m.group === "team").map(toMember);

  return {
    story: page?.story || localAbout.story,
    vision: page?.vision || localAbout.vision,
    mission: page?.mission && page.mission.length > 0 ? page.mission : localAbout.mission,
    leadership: leadership.length > 0 ? leadership : localAbout.leadership,
    team: team.length > 0 ? team : localAbout.team,
    values: localValues,
  };
}

/* ---------- Pricing ---------- */

export { getPricingByService, getPricingExtras, getPricingGroups } from "@/lib/pricing-content";