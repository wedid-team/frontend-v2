import type { QueryClient } from "@tanstack/react-query";
import { mockVendors, type MockScenario } from "@/src/api/mocks/fixtures";
import { getMockPlan, setMockPlan, type MockPlan } from "@/src/api/mocks/plan-state";
import { createMockDataQueries } from "@/src/lib/mock-data-queries";
import type { Won } from "@/src/types/money";
import type {
  SaveActualContractInput,
  SelectVendorForContractInput,
  UpdatePlanSettingsInput,
} from "@/src/types/plan-changes";
import type { UserId } from "@/src/types/session";
import type { PlanVendorSlot, VendorContractHandoff, VendorType } from "@/src/types/vendor";
import type { PlanId } from "@/src/types/wedding-plan";

function checkAmount(amount: Won) {
  if (!Number.isSafeInteger(amount) || amount < 0) {
    throw new Error("금액은 0 이상의 원 단위 안전한 정수여야 합니다.");
  }
}

function getVendorSlot(plan: MockPlan, vendorType: VendorType) {
  const slot = plan.vendorSlots.find((item) => item.type === vendorType);

  if (!slot) {
    throw new Error("계획에 해당 업체 유형의 계약 슬롯이 없습니다.");
  }

  return slot;
}

export function createMockDataChanges(scenario: MockScenario, client: QueryClient, userId: UserId) {
  const queries = createMockDataQueries(scenario);
  const currentPlan = (planId: PlanId) => getMockPlan(client, scenario, userId, planId);

  async function saveVendorSlot(plan: MockPlan, slot: PlanVendorSlot) {
    const planId = plan.detail.id;
    const vendorSlots = plan.vendorSlots.map((item) => (item.type === slot.type ? slot : item));
    const { queryKey } = queries.vendorSlots(userId, planId);

    setMockPlan(client, scenario, { ...plan, vendorSlots });
    await client.cancelQueries({ queryKey, exact: true });
    client.setQueryData(queryKey, structuredClone(currentPlan(planId).vendorSlots));
  }

  async function updatePlanSettings(input: UpdatePlanSettingsInput): Promise<void> {
    const plan = currentPlan(input.planId);
    const detail = { ...plan.detail };

    if (input.kind === "budget") {
      if (input.amount !== null) checkAmount(input.amount);
      detail.plannedBudget = input.amount;
    } else if (input.kind === "conditions") {
      const {
        regionId = detail.conditions.regionId,
        guestCount = detail.conditions.guestCount,
        weddingDate = detail.conditions.weddingDate,
      } = input.conditions;

      detail.conditions = structuredClone({ regionId, guestCount, weddingDate });
    } else {
      throw new Error("지원하는 계획 설정 변경 유형을 사용하세요.");
    }

    const { queryKey } = queries.planDetail(userId, input.planId);
    setMockPlan(client, scenario, { ...plan, detail });
    await client.cancelQueries({ queryKey, exact: true });
    client.setQueryData(queryKey, structuredClone(currentPlan(plan.detail.id).detail));
  }

  async function selectVendorForContract(
    input: SelectVendorForContractInput,
  ): Promise<VendorContractHandoff> {
    const { planId, vendorType, vendorId } = input;
    const plan = currentPlan(planId);
    const slot = getVendorSlot(plan, vendorType);
    const vendor = mockVendors.find((item) => item.id === vendorId);

    if (vendor?.type !== vendorType) {
      throw new Error("해당 유형의 Mock 업체 ID를 사용하세요.");
    }

    await saveVendorSlot(plan, { ...slot, pendingSelection: { vendorId } });
    return { planId, type: vendorType, vendorId };
  }

  async function saveActualContract(input: SaveActualContractInput): Promise<void> {
    const { planId, vendorType, amount } = input;
    const plan = currentPlan(planId);
    const slot = getVendorSlot(plan, vendorType);
    checkAmount(amount);

    if (input.kind === "change-amount") {
      if (!slot.actualContract) {
        throw new Error("금액을 변경할 실제 계약이 없습니다.");
      }

      await saveVendorSlot(plan, {
        ...slot,
        actualContract: { ...slot.actualContract, amount },
      });
      return;
    }

    if (slot.actualContract) {
      throw new Error("기존 계약 업체 교체는 정책 확정 후 지원합니다.");
    }

    switch (input.kind) {
      case "confirm-selection":
        if (!slot.pendingSelection || slot.pendingSelection.vendorId !== input.vendorId) {
          throw new Error("현재 선택 대기 중인 업체 ID를 사용하세요.");
        }

        await saveVendorSlot(plan, {
          ...slot,
          pendingSelection: null,
          actualContract: { counterparty: { kind: "catalog", vendorId: input.vendorId }, amount },
        });
        return;
      case "record-manual":
        if (input.counterparty?.kind !== "manual" || !input.counterparty.name.trim()) {
          throw new Error("직접 입력 업체의 이름을 확인하세요.");
        }

        await saveVendorSlot(plan, {
          ...slot,
          actualContract: { counterparty: structuredClone(input.counterparty), amount },
        });
        return;
      default:
        throw new Error("지원하는 계약 변경 유형을 사용하세요.");
    }
  }

  return { updatePlanSettings, selectVendorForContract, saveActualContract };
}
