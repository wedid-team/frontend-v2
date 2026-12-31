"use client";

import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { SdmBudgetSelector, type SdmBudgetSelectorProps } from "@/features/sdm-recommendation/SdmBudgetSelector";
import { SdmCombinationCard } from "@/features/sdm-recommendation/SdmCombinationCard";
import { formatSdmPriceRange } from "@/features/sdm-recommendation/formatSdmPrice";
import type { SdmTierResult } from "@/types/estimate";
import { cn } from "@/utils/cn";

export interface SdmRecommendationProps extends Omit<SdmBudgetSelectorProps, "className"> {
  variant: "estimate" | "roadmap";
  results: readonly SdmTierResult[];
  expandedCombinationIndexes: readonly number[];
  onCombinationExpandedChange: (index: number, expanded: boolean) => void;
  priceNote?: string;
  className?: string;
}

export function SdmRecommendation({
  variant, results, expandedCombinationIndexes, onCombinationExpandedChange, priceNote, className, ...selector
}: SdmRecommendationProps) {
  const isEstimate = variant === "estimate";
  const selectedTier = selector.tiers.find((tier) => tier.id === selector.selectedTierId);
  const result = results.find((item) => item.tierId === selectedTier?.id);

  return (
    <section className={cn("@container box-border min-w-0 rounded-2xl bg-wedid-common-white px-4 pb-8 text-wedid-gray-900 sm:px-8", isEstimate ? "pt-7" : "pt-8", className)}>
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="flex min-w-0 items-center gap-4">
          {isEstimate && (
            <Image src="/illustrations/sdm/dress.png" alt="" width={56} height={56} className="shrink-0 rounded-2xl object-contain mix-blend-multiply" />
          )}
          <div className="grid min-w-0 gap-1">
            <h3 className="m-0 text-wedid-title-20">스드메</h3>
            <p className="m-0 text-wedid-caption-13 text-wedid-gray-500">
              {isEstimate && "스튜디오 · 드레스 · 메이크업 · "}예산대를 바꾸면 예상 비용이 바로 바뀌어요.
            </p>
          </div>
        </div>
        <p aria-live="polite" className={cn("m-0 font-semibold", isEstimate ? "text-[28px] leading-9 tracking-[-1.5px]" : "text-2xl leading-8")}>
          <span className="sr-only">스드메 예상 비용 </span>{formatSdmPriceRange(result?.estimatedRange ?? null)}
        </p>
      </header>

      <div className={isEstimate ? "mt-7" : "mt-[18px]"}>
        <SdmBudgetSelector {...selector} className={isEstimate ? "gap-3" : undefined} />
      </div>

      <div className={isEstimate ? "mt-9" : "mt-[18px]"}>
        <h4 className={cn("m-0 mb-4 text-wedid-body-15", isEstimate ? "font-semibold" : "mb-[18px] font-medium")}>이 예산대의 스드메 조합</h4>
        {result && result.combinations.length > 0 ? (
          <div className="grid items-start gap-4 @min-[36rem]:grid-cols-3">
            {result.combinations.map((combination, index) => (
              <SdmCombinationCard
                key={`${result.tierId}-${index}-${combination.label}`}
                combination={combination}
                expanded={expandedCombinationIndexes.includes(index)}
                onExpandedChange={(expanded) => onCombinationExpandedChange(index, expanded)}
                priceNote={priceNote}
              />
            ))}
          </div>
        ) : !result ? (
          <p className="m-0 rounded-xl bg-wedid-gray-50 px-5 py-7 text-center text-wedid-caption-13 text-wedid-gray-500">추천 조합 정보 없음</p>
        ) : isEstimate ? (
          <div className="grid gap-1 rounded-xl bg-wedid-gray-50 px-6 py-8 text-center">
            <p className="m-0 text-wedid-label-14-strong">{selectedTier?.label} 예산대에 맞는 조합이 아직 없어요</p>
            <p className="m-0 text-wedid-caption-13 text-wedid-gray-500">다른 예산대를 고르면 바로 다시 보여 드려요.</p>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-2 rounded-xl bg-wedid-gray-50 px-5 py-7 text-wedid-gray-500">
            <Icon name="ui/info" size={20} />
            <p className="m-0 text-wedid-caption-13 font-medium">이 예산대에 맞는 조합이 아직 없어요. 다른 예산대를 골라 보세요.</p>
          </div>
        )}
      </div>
    </section>
  );
}
