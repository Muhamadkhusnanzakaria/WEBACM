import { NextRequest, NextResponse } from "next/server";
import { requireAdmin, sanityAdmin, apiError } from "@/lib/admin-lib";
import { revalidateTag } from "next/cache";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export async function GET(
  _request: NextRequest,
  { params }: RouteContext,
) {
  const auth = await requireAdmin();
  if (!auth.authorized) return auth.response;

  try {
    const { slug } = await params;

    const project = await sanityAdmin.fetch(
      `*[_type == "project" && slug.current == $slug][0] {
        _id,
        "slug": slug.current,
        title,
        client,
        category,
        year,
        summary,
        background,
        challenge,
        solution,
        deliverables
      }`,
      { slug },
    );

    if (!project) {
      return NextResponse.json(
        { error: "Portfolio tidak ditemukan." },
        { status: 404 },
      );
    }

    return NextResponse.json({ project });
  } catch (error) {
    return apiError(error, "Gagal mengambil portfolio.");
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
      `*[_type == "project" && slug.current == $slug][0]._id`,
      { slug },
    );

    if (!existing) {
      return NextResponse.json(
        { error: "Portfolio tidak ditemukan." },
        { status: 404 },
      );
    }

    const updatedSlug = String(body.slug || slug).trim();

    const duplicate = await sanityAdmin.fetch(
      `*[_type == "project" && slug.current == $slug && _id != $id][0]._id`,
      { slug: updatedSlug, id: existing },
    );

    if (duplicate) {
      return NextResponse.json(
        { error: "Slug portfolio sudah digunakan." },
        { status: 409 },
      );
    }

    const updates: Record<string, unknown> = {};

    for (const field of [
      "title",
      "client",
      "category",
      "summary",
      "background",
      "challenge",
      "solution",
    ]) {
      if (body[field] !== undefined) updates[field] = body[field];
    }

    if (body.year !== undefined) {
      updates.year = Number(body.year);
    }

    if (body.deliverables !== undefined) {
      updates.deliverables = Array.isArray(body.deliverables)
        ? body.deliverables
        : [];
    }

    if (body.slug !== undefined) {
      updates.slug = { _type: "slug", current: updatedSlug };
    }

    const project = await sanityAdmin
      .patch(existing)
      .set(updates)
      .commit();

    revalidateTag("sanity", "max");

    return NextResponse.json({ success: true, project });
  } catch (error) {
    return apiError(error, "Gagal memperbarui portfolio.");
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
      `*[_type == "project" && slug.current == $slug][0]._id`,
      { slug },
    );

    if (!existing) {
      return NextResponse.json(
        { error: "Portfolio tidak ditemukan." },
        { status: 404 },
      );
    }

    await sanityAdmin.delete(existing);
    revalidateTag("sanity", "max");

    return NextResponse.json({ success: true });
  } catch (error) {
    return apiError(error, "Gagal menghapus portfolio.");
  }
}