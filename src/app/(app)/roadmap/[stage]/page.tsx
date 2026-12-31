import { notFound } from "next/navigation";
import type { StageKind } from "@/types/roadmap";

const STAGE_TITLES = {
  "budget-and-family-meeting": "예산 일정 합의 · 상견례",
  "venue-contract": "예식장 계약",
  "studio-dress-makeup-contract": "스드메 계약",
  "photo-and-honeymoon": "촬영 · 신혼여행 예약",
  invitations: "청첩장 전달",
  "final-check": "최종 점검",
} satisfies Record<StageKind, string>;

function getStageTitle(stage: string) {
  return Object.entries(STAGE_TITLES).find(([kind]) => kind === stage)?.[1];
}

export function generateStaticParams() {
  return Object.keys(STAGE_TITLES).map((stage) => ({ stage }));
}

export default async function RoadmapStagePage({ params }: PageProps<"/roadmap/[stage]">) {
  const { stage } = await params;
  const title = getStageTitle(stage);

  if (!title) notFound();

  return <h1>{title}</h1>;
}
