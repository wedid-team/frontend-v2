import type {
  EstimateResult,
  SdmBudgetTier,
  SdmTierResult,
} from "@/src/types/estimate";
import type { RoadmapStage, RoadmapTask, StageKind } from "@/src/types/roadmap";
import type { UserProfile } from "@/src/types/session";
import type {
  ActualContract,
  PlanVendorSlot,
  VendorSummary,
  VendorType,
} from "@/src/types/vendor";
import type { WeddingPlan } from "@/src/types/wedding-plan";

type MockPlanFixture = {
  detail: WeddingPlan;
  estimate: EstimateResult;
  roadmap: RoadmapStage[];
  tasks: RoadmapTask[];
  vendorSlots: PlanVendorSlot[];
};

type MockScenarioFixture =
  | { profile: null; plan: null }
  | { profile: UserProfile; plan: MockPlanFixture | null };

const solo = { id: "mock-user-solo", displayName: "가상 서준" } satisfies UserProfile;
const planner = { id: "mock-user-planner", displayName: "가상 다온" } satisfies UserProfile;
const partner = { id: "mock-user-partner", displayName: "가상 해솔" } satisfies UserProfile;

const venue = {
  id: "mock-venue-spring",
  type: "venue",
  name: "가상 봄빛 웨딩홀",
  regionId: "mock-region-seoul",
  publishedPrice: {
    kind: "disclosed",
    value: { kind: "range", range: { min: 14_000_000, max: 18_000_000 } },
  },
} satisfies VendorSummary;

const studio = {
  id: "mock-studio-daylight",
  type: "studio",
  name: "가상 낮빛 스튜디오",
  regionId: venue.regionId,
  publishedPrice: { kind: "disclosed", value: { kind: "fixed", amount: 950_000 } },
} satisfies VendorSummary;

const dress = {
  id: "mock-dress-cotton",
  type: "dress",
  name: "가상 솜결 드레스",
  regionId: venue.regionId,
  publishedPrice: { kind: "disclosed", value: { kind: "fixed", amount: 1_150_000 } },
} satisfies VendorSummary;

const makeup = {
  id: "mock-makeup-dewdrop",
  type: "makeup",
  name: "가상 이슬 메이크업",
  regionId: venue.regionId,
  publishedPrice: { kind: "not-disclosed" },
} satisfies VendorSummary;

export const mockVendors: VendorSummary[] = [venue, studio, dress, makeup];

const plan: WeddingPlan = {
  id: "mock-plan-paired",
  members: [planner, partner].map(({ id, displayName }) => ({ userId: id, displayName })),
  conditions: {
    regionId: venue.regionId,
    guestCount: { kind: "band", bandId: "mock-guests-150-to-200" },
    weddingDate: { kind: "exact", date: "2027-10-16" },
  },
  plannedBudget: 25_000_000,
  lastEditedAt: "2026-12-20T09:00:00Z",
};

export const mockEstimate: EstimateResult = {
  input: { conditions: plan.conditions, budget: plan.plannedBudget },
  total: { min: 16_500_000, max: 21_500_000 },
  venue: venue.publishedPrice.value.range,
};

const standardTier: SdmBudgetTier = {
  id: "mock-sdm-standard",
  label: "스탠다드",
  min: 2_500_000,
  max: 3_500_000,
};

export const mockSdmRecommendations: {
  tiers: SdmBudgetTier[];
  results: SdmTierResult[];
} = {
  tiers: [standardTier],
  results: [
    {
      tierId: standardTier.id,
      estimatedRange: { min: 2_500_000, max: 3_500_000 },
      combinations: [
        {
          label: "균형형",
          estimatedTotal: { min: 2_800_000, max: 3_100_000 },
          vendors: [
            {
              type: studio.type,
              vendorId: studio.id,
              name: studio.name,
              estimatedFrom: studio.publishedPrice.value.amount,
            },
            {
              type: dress.type,
              vendorId: dress.id,
              name: dress.name,
              estimatedFrom: dress.publishedPrice.value.amount,
            },
            {
              type: makeup.type,
              vendorId: makeup.id,
              name: makeup.name,
              estimatedFrom: null,
            },
          ],
        },
      ],
    },
  ],
};

const roadmap: RoadmapStage[] = [
  {
    stage: "budget-and-family-meeting",
    status: "completed",
    recommendedWindow: { startsDaysBeforeWedding: 365, endsDaysBeforeWedding: 300 },
  },
  {
    stage: "venue-contract",
    status: "in-progress",
    recommendedWindow: { startsDaysBeforeWedding: 300, endsDaysBeforeWedding: 240 },
  },
  {
    stage: "studio-dress-makeup-contract",
    status: "pending",
    recommendedWindow: { startsDaysBeforeWedding: 240, endsDaysBeforeWedding: 180 },
  },
  {
    stage: "photo-and-honeymoon",
    status: "pending",
    recommendedWindow: { startsDaysBeforeWedding: 180, endsDaysBeforeWedding: 120 },
  },
  {
    stage: "invitations",
    status: "pending",
    recommendedWindow: { startsDaysBeforeWedding: 120, endsDaysBeforeWedding: 30 },
  },
  {
    stage: "final-check",
    status: "pending",
    recommendedWindow: { startsDaysBeforeWedding: 30, endsDaysBeforeWedding: 0 },
  },
];

const tasks: RoadmapTask[] = [
  {
    id: "mock-task-budget",
    stage: "budget-and-family-meeting",
    title: "설정 예산 합의하기",
    assignment: { kind: "both" },
    completed: true,
    createdAt: "2026-12-15T09:00:00Z",
  },
  {
    id: "mock-task-venue-tour",
    stage: "venue-contract",
    title: "예식장 투어 예약하기",
    assignment: { kind: "member", userId: planner.id },
    completed: true,
    createdAt: "2026-12-16T09:00:00Z",
  },
  {
    id: "mock-task-venue-price",
    stage: "venue-contract",
    title: "예식장 실제 견적 확인하기",
    assignment: { kind: "member", userId: partner.id },
    completed: false,
    createdAt: "2026-12-17T09:00:00Z",
  },
  {
    id: "mock-task-sdm",
    stage: "studio-dress-makeup-contract",
    title: "스드메 업체 확정하기",
    assignment: { kind: "both" },
    completed: false,
    createdAt: "2026-12-18T09:00:00Z",
  },
];

const slotTypes: VendorType[] = ["venue", "studio", "dress", "makeup"];
const pairedPlan: MockPlanFixture = {
  detail: plan,
  estimate: mockEstimate,
  roadmap,
  tasks,
  vendorSlots: slotTypes.map((type) => ({ type, pendingSelection: null, actualContract: null })),
};

const selectedPlan: MockPlanFixture = {
  ...pairedPlan,
  detail: { ...plan, id: "mock-plan-vendor-selected" },
  vendorSlots: pairedPlan.vendorSlots.map((slot) =>
    slot.type === venue.type ? { ...slot, pendingSelection: { vendorId: venue.id } } : slot,
  ),
};

const completedStages: StageKind[] = ["venue-contract", "studio-dress-makeup-contract"];
const contracts: Record<VendorType, ActualContract> = {
  venue: { counterparty: { kind: "catalog", vendorId: venue.id }, amount: 16_000_000 },
  studio: { counterparty: { kind: "catalog", vendorId: studio.id }, amount: 970_000 },
  dress: { counterparty: { kind: "catalog", vendorId: dress.id }, amount: 1_200_000 },
  makeup: {
    counterparty: { kind: "manual", name: "가상 달빛 메이크업", websiteUrl: null },
    amount: 650_000,
  },
};

const completedPlan: MockPlanFixture = {
  ...pairedPlan,
  detail: { ...plan, id: "mock-plan-contract-completed" },
  roadmap: roadmap.map((stage) =>
    completedStages.includes(stage.stage) ? { ...stage, status: "completed" } : stage,
  ),
  tasks: tasks.map((task) =>
    completedStages.includes(task.stage) ? { ...task, completed: true } : task,
  ),
  vendorSlots: pairedPlan.vendorSlots.map((slot) => ({
    ...slot,
    actualContract: contracts[slot.type],
  })),
};

export const mockScenarios = {
  guest: { profile: null, plan: null },
  "no-plan": { profile: solo, plan: null },
  "paired-plan": { profile: planner, plan: pairedPlan },
  "vendor-selected": { profile: planner, plan: selectedPlan },
  "contract-completed": { profile: partner, plan: completedPlan },
} satisfies Record<string, MockScenarioFixture>;

export type MockScenario = keyof typeof mockScenarios;
