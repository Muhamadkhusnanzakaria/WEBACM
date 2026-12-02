import { NextRequest, NextResponse } from "next/server";
import { requireAdmin, sanityAdmin, apiError } from "@/lib/admin-lib";
import { revalidateTag } from "next/cache";

export async function GET() {
  const auth = await requireAdmin();
  if (!auth.authorized) return auth.response;

  try {
    const projects = await sanityAdmin.fetch(
      `*[_type == "project"] | order(year desc) {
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
    );

    return NextResponse.json({ projects });
  } catch (error) {
    return apiError(error, "Gagal mengambil portfolio.");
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
      `*[_type == "project" && slug.current == $slug][0]._id`,
      { slug },
    );

    if (exists) {
      return NextResponse.json(
        { error: "Slug portfolio sudah digunakan." },
        { status: 409 },
      );
    }

    const project = await sanityAdmin.create({
      _type: "project",
      title,
      slug: { _type: "slug", current: slug },
      client: body.client || "",
      category: body.category || "Website",
      year: Number(body.year) || new Date().getFullYear(),
      summary: body.summary || "",
      background: body.background || "",
      challenge: body.challenge || "",
      solution: body.solution || "",
      deliverables: Array.isArray(body.deliverables)
        ? body.deliverables
        : [],
    });

    revalidateTag("sanity", "max");

    return NextResponse.json(
      { success: true, project },
      { status: 201 },
    );
  } catch (error) {
    return apiError(error, "Gagal membuat portfolio.");
  }
}