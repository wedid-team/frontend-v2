import { useId } from "react";
import { Button } from "@/components/ui/Button";
import { formatSdmPriceRange, formatSdmStartingPrice } from "@/features/sdm-recommendation/formatSdmPrice";
import type { SdmCombination, SdmVendorType } from "@/types/estimate";

const VENDOR_LABELS: Record<SdmVendorType, string> = {
  studio: "스튜디오",
  dress: "드레스",
  makeup: "메이크업",
};

export interface SdmCombinationCardProps {
  combination: SdmCombination;
  expanded: boolean;
  onExpandedChange: (expanded: boolean) => void;
  priceNote?: string;
}

export function SdmCombinationCard({ combination, expanded, onExpandedChange, priceNote }: SdmCombinationCardProps) {
  const detailsId = useId();

  return (
    <article className="flex min-w-0 flex-col items-start gap-2 rounded-xl bg-wedid-gray-50 p-5 text-wedid-gray-900">
      <h4 className="m-0 text-wedid-caption-12 font-medium leading-4 text-wedid-primary-400">{combination.label}</h4>
      <p className="m-0 text-wedid-title-20 leading-[26px] tracking-[-0.5px] wrap-anywhere">
        <span className="sr-only">예상 조합 비용 </span>{formatSdmPriceRange(combination.estimatedTotal)}
      </p>
      <div id={detailsId} hidden={!expanded} className="w-full max-w-37">
        {combination.vendors.length > 0 ? (
          <dl className="m-0 grid gap-3">
            {combination.vendors.map((vendor, index) => (
              <div key={`${vendor.type}-${vendor.vendorId ?? ""}-${index}`} className="min-w-0 py-px">
                <dt className="text-wedid-caption-12 text-wedid-gray-400">{VENDOR_LABELS[vendor.type]}</dt>
                <dd className="m-0 flex items-end justify-between gap-3 text-wedid-label-14 tracking-[-0.2px]">
                  <span className="min-w-0 font-semibold wrap-anywhere">{vendor.name}</span>
                  <span className={vendor.estimatedFrom === null ? "shrink-0 text-wedid-caption-12 text-wedid-gray-500" : "shrink-0 text-wedid-gray-700"}>
                    {formatSdmStartingPrice(vendor.estimatedFrom)}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="m-0 text-wedid-caption-12 text-wedid-gray-500">업체 세부 정보 없음</p>
        )}
      </div>
      {priceNote && <p className="m-0 text-wedid-caption-12 text-wedid-gray-400">{priceNote}</p>}
      <Button
        variant="small"
        className="px-3"
        aria-expanded={expanded}
        aria-controls={detailsId}
        aria-label={`${combination.label} ${expanded ? "접기" : "세부 내용"}`}
        endIcon={expanded ? "ui/chevron-up" : "ui/chevron-down"}
        onClick={() => onExpandedChange(!expanded)}
      >
        {expanded ? "접기" : "세부 내용"}
      </Button>
    </article>
  );
}
