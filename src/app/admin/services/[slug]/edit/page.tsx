
import { connection } from "next/server";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/Auth";
import EditServiceForm from "./EditServiceForm";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default async function EditServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await connection();

  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/admin/login");
  }

  const { slug } = await params;

  return <EditServiceForm slug={slug} />;
}
