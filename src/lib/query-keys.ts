import type { UserId } from "@/src/types/session";
import type { PlanId } from "@/src/types/wedding-plan";

const userKey = (userId: UserId) => ["user", userId] as const;
const planKey = (userId: UserId, planId: PlanId) =>
  [...userKey(userId), "plan", planId] as const;

export const queryKeys = {
  session: ["session"] as const,
  user: userKey,
  profile: (userId: UserId) => [...userKey(userId), "profile"] as const,
  activePlan: (userId: UserId) => [...userKey(userId), "active-plan"] as const,
  plan: planKey,
  planDetail: (userId: UserId, planId: PlanId) =>
    [...planKey(userId, planId), "detail"] as const,
  planEstimate: (userId: UserId, planId: PlanId) =>
    [...planKey(userId, planId), "estimate"] as const,
  roadmap: (userId: UserId, planId: PlanId) =>
    [...planKey(userId, planId), "roadmap"] as const,
  tasks: (userId: UserId, planId: PlanId) =>
    [...planKey(userId, planId), "tasks"] as const,
  vendorSlots: (userId: UserId, planId: PlanId) =>
    [...planKey(userId, planId), "vendor-slots"] as const,
  vendors: ["vendors"] as const,
};
