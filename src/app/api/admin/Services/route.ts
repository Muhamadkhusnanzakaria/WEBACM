import { NextRequest, NextResponse } from "next/server";
import { requireAdmin, sanityAdmin, apiError } from "@/lib/admin-lib";
import { revalidateTag } from "next/cache";

export async function GET() {
  const auth = await requireAdmin();
  if (!auth.authorized) return auth.response;

  try {
    const services = await sanityAdmin.fetch(
      `*[_type == "service"] | order(order asc) {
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
    );

    return NextResponse.json({ services });
  } catch (error) {
    return apiError(error, "Gagal mengambil layanan.");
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
        { error: "Judul dan slug layanan wajib diisi." },
        { status: 400 },
      );
    }

    const exists = await sanityAdmin.fetch(
      `*[_type == "service" && slug.current == $slug][0]._id`,
      { slug },
    );

    if (exists) {
      return NextResponse.json(
        { error: "Slug layanan sudah digunakan." },
        { status: 409 },
      );
    }

    const service = await sanityAdmin.create({
      _type: "service",
      title,
      slug: { _type: "slug", current: slug },
      shortDescription: body.shortDescription || "",
      description: body.description || "",
      problems: Array.isArray(body.problems) ? body.problems : [],
      scope: Array.isArray(body.scope) ? body.scope : [],
      process: Array.isArray(body.process)
        ? body.process.map((item: { title?: string; description?: string }) => ({
            _type: "object",
            _key: crypto.randomUUID().replace(/-/g, ""),
            title: item.title || "",
            description: item.description || "",
          }))
        : [],
      deliverables: Array.isArray(body.deliverables)
        ? body.deliverables
        : [],
      order: Number(body.order) || 0,
    });

    revalidateTag("sanity", "max");

    return NextResponse.json(
      { success: true, service },
      { status: 201 },
    );
  } catch (error) {
    return apiError(error, "Gagal membuat layanan.");
  }
}