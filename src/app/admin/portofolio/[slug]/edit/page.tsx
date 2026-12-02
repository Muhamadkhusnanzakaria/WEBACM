
import { connection } from "next/server";
import { getServerSession } from "next-auth";
import { redirect, notFound } from "next/navigation";
import { authOptions } from "@/lib/Auth";
import { getProjects } from "@/lib/content";
import EditPortfolioForm from "./EditPortofolioForm";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function EditPortfolioPage({ params }: Props) {
  await connection();

  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/admin/login");
  }

  const { slug } = await params;
  const projects = await getProjects();

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return <EditPortfolioForm project={project} />;
}
