import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { createClient } from "@sanity/client";
import { authOptions } from "@/lib/Auth";

export async function requireAdmin() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    return {
      authorized: false as const,
      response: NextResponse.json(
        { error: "Unauthorized. Silakan login sebagai admin." },
        { status: 401 },
      ),
    };
  }

  return { authorized: true as const };
}

export const sanityAdmin = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || process.env.SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || process.env.SANITY_DATASET || "production",
  apiVersion: "2025-01-01",
  useCdn: false,
  token: process.env.SANITY_API_TOKEN,
});

export function apiError(error: unknown, message: string) {
  console.error(message, error);

  return NextResponse.json(
    { error: message },
    { status: 500 },
  );
}