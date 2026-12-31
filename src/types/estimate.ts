import type { Won, WonRange } from "@/src/types/money";
import type { VendorId, VendorType } from "@/src/types/vendor";
import type { WeddingConditions } from "@/src/types/wedding-plan";

export type EstimateInput = {
  conditions: WeddingConditions;
  budget: Won | null;
};

export type EstimateResult = {
  input: EstimateInput;
  total: WonRange | null;
  venue: WonRange | null;
};

export type SdmVendorType = Exclude<VendorType, "venue">;

export type SdmBudgetTier = {
  id: string;
  label: string;
  min: Won | null;
  max: Won | null;
};

export type SdmCombination = {
  label: string;
  estimatedTotal: WonRange | null;
  vendors: {
    type: SdmVendorType;
    vendorId: VendorId | null;
    name: string;
    estimatedFrom: Won | null;
  }[];
};

export type SdmTierResult = {
  tierId: SdmBudgetTier["id"];
  estimatedRange: WonRange | null;
  combinations: SdmCombination[];
};
