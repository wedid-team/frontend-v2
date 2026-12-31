import { notFound } from "next/navigation";
import { getStageTitle, STAGE_TITLES } from "@/components/layout/navigation";

export function generateStaticParams() {
  return Object.keys(STAGE_TITLES).map((stage) => ({ stage }));
}

export default async function RoadmapStagePage({ params }: PageProps<"/roadmap/[stage]">) {
  const { stage } = await params;
  const title = getStageTitle(stage);

  if (!title) notFound();

  return <h1>{title}</h1>;
}
