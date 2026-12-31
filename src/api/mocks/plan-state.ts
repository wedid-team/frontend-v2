import type { QueryClient } from "@tanstack/react-query";
import { mockScenarios, type MockScenario } from "@/src/api/mocks/fixtures";
import type { UserId } from "@/src/types/session";
import type { PlanId } from "@/src/types/wedding-plan";

export type MockPlan = NonNullable<(typeof mockScenarios)[MockScenario]["plan"]>;

// 브라우저 또는 서버 요청에 속한 QueryClient마다 변경값을 따로 보관한다.
const plansByClient = new WeakMap<QueryClient, Map<MockScenario, MockPlan>>();

export function getMockProfile(scenario: MockScenario, userId: UserId) {
  const profile = mockScenarios[scenario].profile;

  if (!profile || profile.id !== userId) {
    throw new Error("선택한 Mock 시나리오의 사용자 ID를 사용하세요.");
  }

  return profile;
}

export function getMockPlan(
  client: QueryClient,
  scenario: MockScenario,
  userId: UserId,
  planId: PlanId,
) {
  getMockProfile(scenario, userId);
  const plan = plansByClient.get(client)?.get(scenario) ?? mockScenarios[scenario].plan;

  if (!plan || plan.detail.id !== planId) {
    throw new Error("선택한 Mock 시나리오의 활성 계획 ID를 사용하세요.");
  }

  return plan;
}

export function setMockPlan(client: QueryClient, scenario: MockScenario, plan: MockPlan) {
  let plans = plansByClient.get(client);

  if (!plans) {
    plans = new Map();
    plansByClient.set(client, plans);
  }

  plans.set(scenario, plan);
}
