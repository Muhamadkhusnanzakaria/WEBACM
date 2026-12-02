import { NextRequest, NextResponse } from "next/server";
import { requireAdmin, sanityAdmin, apiError } from "@/lib/admin-lib";
import { revalidateTag } from "next/cache";
import { company } from "@/data/company";

const settingsId = "siteSettings";

const defaultSettings = {
  name: company.name,
  shortName: company.shortName,
  tagline: company.tagline,
  description: company.description,
  url: company.url,
  contact: {
    email: company.contact.email,
    phone: company.contact.phone,
    whatsapp: company.contact.whatsapp,
    address: company.contact.address,
  },
  social: {
    instagram: company.social.instagram,
    linkedin: company.social.linkedin,
    tiktok: company.social.tiktok,
    youtube: company.social.youtube,
  },
  seo: {
    title: `${company.name} | ${company.tagline}`,
    description: company.description,
    image: "",
  },
};

export async function GET() {
  const auth = await requireAdmin();
  if (!auth.authorized) return auth.response;

  try {
    const saved = await sanityAdmin.fetch(
      `*[_id == $id][0] {
        name,
        shortName,
        tagline,
        description,
        url,
        contact,
        social,
        seo
      }`,
      { id: settingsId },
    );

    return NextResponse.json({
      settings: {
        ...defaultSettings,
        ...(saved || {}),
        contact: {
          ...defaultSettings.contact,
          ...(saved?.contact || {}),
        },
        social: {
          ...defaultSettings.social,
          ...(saved?.social || {}),
        },
        seo: {
          ...defaultSettings.seo,
          ...(saved?.seo || {}),
        },
      },
    });
  } catch (error) {
    return apiError(error, "Gagal mengambil pengaturan website.");
  }
}

export async function PATCH(request: NextRequest) {
  const auth = await requireAdmin();
  if (!auth.authorized) return auth.response;

  try {
    const body = await request.json();

    if (
      typeof body.name !== "string" ||
      !body.name.trim() ||
      typeof body.shortName !== "string" ||
      !body.shortName.trim()
    ) {
      return NextResponse.json(
        { error: "Nama perusahaan dan nama singkat wajib diisi." },
        { status: 400 },
      );
    }

    const settings = {
      _id: settingsId,
      _type: "siteSettings",
      name: body.name.trim(),
      shortName: body.shortName.trim(),
      tagline: String(body.tagline || ""),
      description: String(body.description || ""),
      url: String(body.url || ""),
      contact: {
        email: String(body.contact?.email || ""),
        phone: String(body.contact?.phone || ""),
        whatsapp: String(body.contact?.whatsapp || ""),
        address: String(body.contact?.address || ""),
      },
      social: {
        instagram: String(body.social?.instagram || ""),
        linkedin: String(body.social?.linkedin || ""),
        tiktok: String(body.social?.tiktok || ""),
        youtube: String(body.social?.youtube || ""),
      },
      seo: {
        title: String(body.seo?.title || ""),
        description: String(body.seo?.description || ""),
        image: String(body.seo?.image || ""),
      },
    };

    const result = await sanityAdmin
      .createOrReplace(settings);

    revalidateTag("sanity", "max");

    return NextResponse.json({
      success: true,
      settings: result,
    });
  } catch (error) {
    return apiError(error, "Gagal menyimpan pengaturan website.");
  }
}