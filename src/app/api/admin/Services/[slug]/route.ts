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

    const service = await sanityAdmin.fetch(
      `*[_type == "service" && slug.current == $slug][0] {
        _id,
        "slug": slug.current,
        title,
        shortDescription,
        description,
        problems,
        scope,
        process,
        deliverables,
        order
      }`,
      { slug },
    );

    if (!service) {
      return NextResponse.json(
        { error: "Layanan tidak ditemukan." },
        { status: 404 },
      );
    }

    return NextResponse.json({ service });
  } catch (error) {
    return apiError(error, "Gagal mengambil layanan.");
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
      `*[_type == "service" && slug.current == $slug][0]._id`,
      { slug },
    );

    if (!existing) {
      return NextResponse.json(
        { error: "Layanan tidak ditemukan." },
        { status: 404 },
      );
    }

    const updatedSlug = String(body.slug || slug).trim();

    const duplicate = await sanityAdmin.fetch(
      `*[_type == "service" && slug.current == $slug && _id != $id][0]._id`,
      { slug: updatedSlug, id: existing },
    );

    if (duplicate) {
      return NextResponse.json(
        { error: "Slug layanan sudah digunakan." },
        { status: 409 },
      );
    }

    const updates: Record<string, unknown> = {};

    for (const field of [
      "title",
      "shortDescription",
      "description",
    ]) {
      if (body[field] !== undefined) updates[field] = body[field];
    }

    for (const field of [
      "problems",
      "scope",
      "deliverables",
    ]) {
      if (body[field] !== undefined) {
        updates[field] = Array.isArray(body[field]) ? body[field] : [];
      }
    }

    if (body.process !== undefined) {
      updates.process = Array.isArray(body.process)
        ? body.process.map((item: { title?: string; description?: string }) => ({
            _type: "object",
            _key: crypto.randomUUID().replace(/-/g, ""),
            title: item.title || "",
            description: item.description || "",
          }))
        : [];
    }

    if (body.order !== undefined) {
      updates.order = Number(body.order) || 0;
    }

    if (body.slug !== undefined) {
      updates.slug = { _type: "slug", current: updatedSlug };
    }

    const service = await sanityAdmin
      .patch(existing)
      .set(updates)
      .commit();

    revalidateTag("sanity", "max");

    return NextResponse.json({ success: true, service });
  } catch (error) {
    return apiError(error, "Gagal memperbarui layanan.");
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
      `*[_type == "service" && slug.current == $slug][0]._id`,
      { slug },
    );

    if (!existing) {
      return NextResponse.json(
        { error: "Layanan tidak ditemukan." },
        { status: 404 },
      );
    }

    await sanityAdmin.delete(existing);
    revalidateTag("sanity", "max");

    return NextResponse.json({ success: true });
  } catch (error) {
    return apiError(error, "Gagal menghapus layanan.");
  }
}