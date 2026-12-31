import type { Won } from "@/src/types/money";
import type { UserId } from "@/src/types/session";

export type PlanId = string;

export type ActivePlan = {
  planId: PlanId | null;
};

export type WeddingDate =
  | { kind: "exact"; date: string } // YYYY-MM-DD
  | { kind: "month"; month: string } // YYYY-MM
  | { kind: "undecided" };

export type GuestCount =
  | { kind: "band"; bandId: string }
  | { kind: "unknown" };

export type WeddingConditions = {
  regionId: string | null;
  guestCount: GuestCount;
  weddingDate: WeddingDate;
};

export type PlanMember = {
  userId: UserId;
  displayName: string | null;
};

export type WeddingPlan = {
  id: PlanId;
  members: PlanMember[];
  conditions: WeddingConditions;
  plannedBudget: Won | null;
  lastEditedAt: string | null;
};
