import type { Won } from "@/src/types/money";
import type { ContractCounterparty, VendorId, VendorType } from "@/src/types/vendor";
import type { PlanId, WeddingConditions } from "@/src/types/wedding-plan";

export type UpdatePlanSettingsInput = { planId: PlanId } & (
  | { kind: "conditions"; conditions: Partial<WeddingConditions> }
  | { kind: "budget"; amount: Won | null }
);

export type SelectVendorForContractInput = {
  planId: PlanId;
  vendorType: VendorType;
  vendorId: VendorId;
};

export type SaveActualContractInput = {
  planId: PlanId;
  vendorType: VendorType;
  amount: Won;
} & (
  | { kind: "confirm-selection"; vendorId: VendorId }
  | {
      kind: "record-manual";
      counterparty: Extract<ContractCounterparty, { kind: "manual" }>;
    }
  | { kind: "change-amount" }
);
