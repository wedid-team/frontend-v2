"use client";

import { useState } from "react";
import { SdmRecommendation, type SdmRecommendationProps } from "@/features/sdm-recommendation";
import type { SdmBudgetTier, SdmTierResult } from "@/types/estimate";

const TIERS = [
  { id: "preview-basic", label: "베이직", min: null, max: 2_500_000 },
  { id: "preview-standard", label: "스탠다드", min: 2_500_000, max: 3_500_000 },
  { id: "preview-premium", label: "프리미엄", min: 3_500_000, max: 4_500_000 },
  { id: "preview-luxury", label: "럭셔리", min: 4_500_000, max: null },
] satisfies SdmBudgetTier[];

const ARTWORK = {
  "preview-basic": "tulip",
  "preview-standard": "bouquet",
  "preview-premium": "ring",
  "preview-luxury": "crown",
} satisfies SdmRecommendationProps["artworkByTier"];

// 검증용 표시 데이터. 금액과 첫 조합의 상세는 Figma 예시를 사용한다.
const RESULTS = [
  {
    tierId: "preview-standard",
    estimatedRange: { min: 2_500_000, max: 3_500_000 },
    combinations: [
      {
        label: "실속형",
        estimatedTotal: { min: 2_550_000, max: 2_800_000 },
        vendors: [
          { type: "studio", vendorId: null, name: "모먼트 스튜디오", estimatedFrom: 950_000 },
          { type: "dress", vendorId: null, name: "아뜰리에 화이트", estimatedFrom: 1_100_000 },
          { type: "makeup", vendorId: null, name: "메이크업 담", estimatedFrom: 500_000 },
        ],
      },
      { label: "균형형", estimatedTotal: { min: 2_900_000, max: 3_200_000 }, vendors: [] },
      { label: "프리미엄형", estimatedTotal: { min: 3_200_000, max: 3_500_000 }, vendors: [] },
    ],
  },
  {
    tierId: "preview-basic",
    estimatedRange: null,
    combinations: [
      {
        label: "가격 입력 전",
        estimatedTotal: null,
        vendors: [{ type: "studio", vendorId: null, name: "모먼트 스튜디오", estimatedFrom: null }],
      },
    ],
  },
  { tierId: "preview-luxury", estimatedRange: null, combinations: [] },
] satisfies SdmTierResult[];

function RecommendationExample({ variant }: { variant: SdmRecommendationProps["variant"] }) {
  const isEstimate = variant === "estimate";
  const [tierId, setTierId] = useState("preview-standard");
  const [expandedIndexes, setExpandedIndexes] = useState<number[]>(isEstimate ? [0] : []);

  return (
    <div className="min-w-0">
      <h3 className="mt-0 mb-3 text-wedid-title-16">{isEstimate ? "A 예상 비용 결과" : "B 스드메 계약 단계"}</h3>
      <SdmRecommendation
        variant={variant}
        className={isEstimate ? "max-w-225" : "max-w-192"}
        tiers={TIERS}
        results={RESULTS}
        selectedTierId={tierId}
        recommendedTierId="preview-standard"
        artworkByTier={ARTWORK}
        expandedCombinationIndexes={expandedIndexes}
        priceNote={tierId === "preview-standard" ? "기본 상품 합산 · 플래너 경유가" : undefined}
        onTierChange={(id) => {
          setTierId(id);
          setExpandedIndexes([]);
        }}
        onCombinationExpandedChange={(index, expanded) => {
          setExpandedIndexes((indexes) => expanded ? [...indexes, index] : indexes.filter((item) => item !== index));
        }}
      />
    </div>
  );
}

export function SdmRecommendationPreview() {
  return (
    <div className="grid gap-8 rounded-xl bg-wedid-gray-50 p-3 sm:p-5">
      <RecommendationExample variant="estimate" />
      <RecommendationExample variant="roadmap" />
    </div>
  );
}
