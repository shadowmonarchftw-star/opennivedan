import { notFound } from "next/navigation";
import { getAllProcedureSlugs, getProcedureBySlug } from "@/lib/procedures";
import { ProcedureWorkspace } from "@/components/ProcedureWorkspace";

export function generateStaticParams() {
  return getAllProcedureSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const procedure = getProcedureBySlug(slug);
  if (!procedure) {
    return { title: "Procedure Not Found — OpenNivedan" };
  }
  return {
    title: `${procedure.title.en} (${procedure.title.ne}) — OpenNivedan`,
    description: procedure.summary.en,
  };
}

export default async function ProcedurePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const procedure = getProcedureBySlug(slug);

  if (!procedure) {
    notFound();
  }

  return <ProcedureWorkspace procedure={procedure} />;
}
