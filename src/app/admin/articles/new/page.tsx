
import { connection } from "next/server";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/Auth";
import NewArticleForm from "./NewArticleForm";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default async function NewArticlePage() {
  await connection();

  const session = await getServerSession(authOptions);

  if (!session?.user) redirect("/admin/login");

  return <NewArticleForm />;
}
