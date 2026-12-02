import { NextRequest, NextResponse } from "next/server";
import { requireAdmin, sanityAdmin, apiError } from "@/lib/admin-lib";
import { revalidateTag } from "next/cache";

function toPortableText(value: unknown) {
  if (Array.isArray(value)) {
    return value;
  }

  if (typeof value !== "string") return [];

  return value
    .split(/\n+/)
    .map((text) => text.trim())
    .filter(Boolean)
    .map((text) => ({
      _type: "block",
      _key: crypto.randomUUID().replace(/-/g, ""),
      style: "normal",
      markDefs: [],
      children: [
        {
          _type: "span",
          _key: crypto.randomUUID().replace(/-/g, ""),
          text,
          marks: [],
        },
      ],
    }));
}

export async function GET() {
  const auth = await requireAdmin();
  if (!auth.authorized) return auth.response;

  try {
    const articles = await sanityAdmin.fetch(
      `*[_type == "article"] | order(date desc) {
        _id,
        "slug": slug.current,
        title,
        excerpt,
        category,
        date,
        readTime,
        author,
        featured,
        body
      }`,
    );

    return NextResponse.json({ articles });
  } catch (error) {
    return apiError(error, "Gagal mengambil artikel.");
  }
}

export async function POST(request: NextRequest) {
  const auth = await requireAdmin();
  if (!auth.authorized) return auth.response;

  try {
    const body = await request.json();

    const title = String(body.title || "").trim();
    const slug = String(body.slug || "").trim();

    if (!title || !slug) {
      return NextResponse.json(
        { error: "Judul dan slug wajib diisi." },
        { status: 400 },
      );
    }

    const exists = await sanityAdmin.fetch(
      `*[_type == "article" && slug.current == $slug][0]._id`,
      { slug },
    );

    if (exists) {
      return NextResponse.json(
        { error: "Slug artikel sudah digunakan." },
        { status: 409 },
      );
    }

    const article = await sanityAdmin.create({
      _type: "article",
      title,
      slug: { _type: "slug", current: slug },
      excerpt: body.excerpt || "",
      category: body.category || "Insights",
      date: body.date || new Date().toISOString().slice(0, 10),
      readTime: body.readTime || "",
      author: body.author || "ACM",
      featured: Boolean(body.featured),
      body: toPortableText(body.body),
    });

    revalidateTag("sanity", "max");

    return NextResponse.json(
      { success: true, article },
      { status: 201 },
    );
  } catch (error) {
    return apiError(error, "Gagal membuat artikel.");
  }
}