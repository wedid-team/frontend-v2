import type { Won, WonRange } from "@/src/types/money";
import type { PlanId } from "@/src/types/wedding-plan";

export type VendorId = string;
export type VendorType = "venue" | "studio" | "dress" | "makeup";

export type PublishedPrice =
  | {
      kind: "disclosed";
      value: { kind: "fixed"; amount: Won } | { kind: "range"; range: WonRange };
    }
  | { kind: "not-disclosed" }
  | { kind: "unknown" };

export type ReferenceMarketPrice = {
  range: WonRange;
  sourceLabel: string | null;
};

export type VendorSummary = {
  id: VendorId;
  type: VendorType;
  name: string;
  regionId: string | null;
  publishedPrice: PublishedPrice;
};

export type VendorContractHandoff = {
  planId: PlanId;
  type: VendorType;
  vendorId: VendorId;
};

export type ContractCounterparty =
  | { kind: "catalog"; vendorId: VendorId }
  | { kind: "manual"; name: string; websiteUrl: string | null };

export type ActualContract = {
  counterparty: ContractCounterparty;
  amount: Won;
};

export type PlanVendorSlot = {
  type: VendorType;
  pendingSelection: { vendorId: VendorId } | null;
  actualContract: ActualContract | null;
};
