import Image from "next/image";
import { useId } from "react";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { formatSdmBudgetTier } from "@/features/sdm-recommendation/formatSdmPrice";
import type { SdmBudgetTier } from "@/types/estimate";
import { cn } from "@/utils/cn";

const TIER_ARTWORK = {
  tulip: "/illustrations/sdm/tulip.png",
  bouquet: "/illustrations/sdm/bouquet.png",
  ring: "/illustrations/sdm/ring.png",
  crown: "/illustrations/sdm/crown.png",
};

export type SdmTierArtwork = keyof typeof TIER_ARTWORK;

export interface SdmBudgetSelectorProps {
  tiers: readonly SdmBudgetTier[];
  selectedTierId: SdmBudgetTier["id"] | null;
  onTierChange: (tierId: SdmBudgetTier["id"]) => void;
  recommendedTierId?: SdmBudgetTier["id"];
  artworkByTier?: Readonly<Partial<Record<string, SdmTierArtwork>>>;
  className?: string;
}

export function SdmBudgetSelector({
  tiers, selectedTierId, onTierChange, recommendedTierId, artworkByTier, className,
}: SdmBudgetSelectorProps) {
  const name = useId();

  return (
    <fieldset className="@container m-0 min-w-0 border-0 p-0">
      <legend className="sr-only">스드메 예산대</legend>
      <div className={cn("grid grid-cols-2 gap-4 @min-[40rem]:grid-cols-4", className)}>
        {tiers.map((tier) => {
          const selected = tier.id === selectedTierId;
          const artwork = artworkByTier?.[tier.id];

          return (
            <label
              key={tier.id}
              className={cn(
                "relative box-border flex min-h-40 min-w-0 cursor-pointer flex-col justify-between gap-5 rounded-xl p-4",
                "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-wedid-primary-600",
                selected
                  ? "bg-wedid-primary-25 text-wedid-primary-600 inset-ring-2 inset-ring-wedid-primary-400"
                  : "bg-wedid-gray-50 text-wedid-gray-900 hover:bg-wedid-gray-100",
              )}
            >
              <input
                type="radio"
                name={name}
                value={tier.id}
                checked={selected}
                onChange={() => onTierChange(tier.id)}
                className="sr-only forced-colors:not-sr-only"
              />
              <span aria-hidden="true" className="block size-15">
                {artwork && <Image src={TIER_ARTWORK[artwork]} alt="" width={60} height={60} className="block rounded-2xl object-contain mix-blend-multiply" />}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-4 right-4 grid size-6 place-items-center rounded-full forced-colors:hidden",
                  selected ? "bg-wedid-primary-400 text-wedid-common-white" : "inset-ring-2 inset-ring-wedid-gray-200",
                )}
              >
                {selected && <Icon name="ui/check" size={18} monochrome />}
              </span>
              <span className="grid min-w-0 gap-1">
                <span className="flex min-h-6 flex-wrap items-center gap-1.5">
                  <span className="text-wedid-title-16 leading-5 wrap-anywhere">{tier.label}</span>
                  {tier.id === recommendedTierId && <Badge>추천</Badge>}
                </span>
                <span className="text-wedid-caption-12 text-wedid-gray-500">{formatSdmBudgetTier(tier)}</span>
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
