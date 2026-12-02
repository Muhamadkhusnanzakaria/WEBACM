import { NextRequest, NextResponse } from "next/server";
import { requireAdmin, sanityAdmin, apiError } from "@/lib/admin-lib";
import { revalidateTag } from "next/cache";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

function toPortableText(value: unknown) {
  if (Array.isArray(value)) return value;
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
      children: [{
        _type: "span",
        _key: crypto.randomUUID().replace(/-/g, ""),
        text,
        marks: [],
      }],
    }));
}

export async function GET(
  _request: NextRequest,
  { params }: RouteContext,
) {
  const auth = await requireAdmin();
  if (!auth.authorized) return auth.response;

  try {
    const { slug } = await params;

    const article = await sanityAdmin.fetch(
      `*[_type == "article" && slug.current == $slug][0] {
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
      { slug },
    );

    if (!article) {
      return NextResponse.json(
        { error: "Artikel tidak ditemukan." },
        { status: 404 },
      );
    }

    return NextResponse.json({ article });
  } catch (error) {
    return apiError(error, "Gagal mengambil artikel.");
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: RouteContext,
) {
  const auth = await requireAdmin();
  if (!auth.authorized) return auth.response;

  try {
    const { slug } = await params;
    const body = await request.json();

    const existing = await sanityAdmin.fetch(
      `*[_type == "article" && slug.current == $slug][0]._id`,
      { slug },
    );

    if (!existing) {
      return NextResponse.json(
        { error: "Artikel tidak ditemukan." },
        { status: 404 },
      );
    }

    const updatedSlug = String(body.slug || slug).trim();

    const duplicate = await sanityAdmin.fetch(
      `*[_type == "article" && slug.current == $slug && _id != $id][0]._id`,
      { slug: updatedSlug, id: existing },
    );

    if (duplicate) {
      return NextResponse.json(
        { error: "Slug artikel sudah digunakan." },
        { status: 409 },
      );
    }

    const updates: Record<string, unknown> = {};

    for (const field of [
      "title",
      "excerpt",
      "category",
      "date",
      "readTime",
      "author",
      "featured",
    ]) {
      if (body[field] !== undefined) updates[field] = body[field];
    }

    if (body.slug !== undefined) {
      updates.slug = { _type: "slug", current: updatedSlug };
    }

    if (body.body !== undefined) {
      updates.body = toPortableText(body.body);
    }

    const article = await sanityAdmin
      .patch(existing)
      .set(updates)
      .commit();

    revalidateTag("sanity", "max");

    return NextResponse.json({ success: true, article });
  } catch (error) {
    return apiError(error, "Gagal memperbarui artikel.");
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: RouteContext,
) {
  const auth = await requireAdmin();
  if (!auth.authorized) return auth.response;

  try {
    const { slug } = await params;

    const existing = await sanityAdmin.fetch(
      `*[_type == "article" && slug.current == $slug][0]._id`,
      { slug },
    );

    if (!existing) {
      return NextResponse.json(
        { error: "Artikel tidak ditemukan." },
        { status: 404 },
      );
    }

    await sanityAdmin.delete(existing);
    revalidateTag("sanity", "max");

    return NextResponse.json({ success: true });
  } catch (error) {
    return apiError(error, "Gagal menghapus artikel.");
  }
}