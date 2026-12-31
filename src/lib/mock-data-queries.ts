import { queryOptions, type QueryKey } from "@tanstack/react-query";
import {
  mockEstimate,
  mockScenarios,
  mockSdmRecommendations,
  mockVendors,
  type MockScenario,
} from "@/src/api/mocks/fixtures";
import { getMockPlan, getMockProfile } from "@/src/api/mocks/plan-state";
import { queryKeys } from "@/src/lib/query-keys";
import type { Session, UserId } from "@/src/types/session";
import type { ActivePlan, PlanId } from "@/src/types/wedding-plan";

export function createMockDataQueries(scenario: MockScenario) {
  if (process.env.NODE_ENV !== "development" && process.env.NODE_ENV !== "test") {
    throw new Error("공통 Mock 조회는 개발 및 테스트 환경에서만 사용할 수 있습니다.");
  }

  const fixture = mockScenarios[scenario];
  const mockKey = (key: QueryKey) => ["mock", scenario, ...key] as const;

  return {
    session: () =>
      queryOptions({
        queryKey: mockKey(queryKeys.session),
        queryFn: (): Session =>
          fixture.profile
            ? { kind: "authenticated", userId: fixture.profile.id }
            : { kind: "guest" },
      }),
    profile: (userId: UserId) =>
      queryOptions({
        queryKey: mockKey(queryKeys.profile(userId)),
        queryFn: () => structuredClone(getMockProfile(scenario, userId)),
      }),
    activePlan: (userId: UserId) =>
      queryOptions({
        queryKey: mockKey(queryKeys.activePlan(userId)),
        queryFn: (): ActivePlan => {
          getMockProfile(scenario, userId);
          return { planId: fixture.plan?.detail.id ?? null };
        },
      }),
    planDetail: (userId: UserId, planId: PlanId) =>
      queryOptions({
        queryKey: mockKey(queryKeys.planDetail(userId, planId)),
        queryFn: ({ client }) =>
          structuredClone(getMockPlan(client, scenario, userId, planId).detail),
      }),
    planEstimate: (userId: UserId, planId: PlanId) =>
      queryOptions({
        queryKey: mockKey(queryKeys.planEstimate(userId, planId)),
        queryFn: ({ client }) =>
          structuredClone(getMockPlan(client, scenario, userId, planId).estimate),
      }),
    roadmap: (userId: UserId, planId: PlanId) =>
      queryOptions({
        queryKey: mockKey(queryKeys.roadmap(userId, planId)),
        queryFn: ({ client }) =>
          structuredClone(getMockPlan(client, scenario, userId, planId).roadmap),
      }),
    tasks: (userId: UserId, planId: PlanId) =>
      queryOptions({
        queryKey: mockKey(queryKeys.tasks(userId, planId)),
        queryFn: ({ client }) =>
          structuredClone(getMockPlan(client, scenario, userId, planId).tasks),
      }),
    vendorSlots: (userId: UserId, planId: PlanId) =>
      queryOptions({
        queryKey: mockKey(queryKeys.vendorSlots(userId, planId)),
        queryFn: ({ client }) =>
          structuredClone(getMockPlan(client, scenario, userId, planId).vendorSlots),
      }),
    vendors: () =>
      queryOptions({
        queryKey: mockKey(queryKeys.vendors),
        queryFn: () => structuredClone(mockVendors),
      }),
    previewEstimate: () =>
      queryOptions({
        queryKey: mockKey(["preview-estimate"]),
        queryFn: () => structuredClone(mockEstimate),
      }),
    sdmRecommendations: () =>
      queryOptions({
        queryKey: mockKey(["sdm-recommendations"]),
        queryFn: () => structuredClone(mockSdmRecommendations),
      }),
  };
}
