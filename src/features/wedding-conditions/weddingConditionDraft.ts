import type { EstimateInput } from "@/types/estimate";
import type { Won } from "@/types/money";
import type { WeddingConditions, WeddingDate } from "@/types/wedding-plan";

export interface WeddingDateDraft {
  kind: WeddingDate["kind"] | null;
  date: string;
  year: string;
  month: string;
}

export interface BudgetDraft {
  text: string;
  undecided: boolean;
}

export interface WeddingConditionDraft {
  regionId: WeddingConditions["regionId"];
  guestCount: WeddingConditions["guestCount"] | null;
  weddingDate: WeddingDateDraft;
  budget: BudgetDraft;
}

export type WeddingConditionErrors = Partial<Record<keyof WeddingConditionDraft | "form", string>>;

const wholeNumber = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 });
const wonPerManwon = 10_000;

function formatBudget(amount: Won): string {
  const whole = Math.trunc(amount / wonPerManwon);
  const fraction = String(amount % wonPerManwon).padStart(4, "0").replace(/0+$/, "");
  return fraction ? `${wholeNumber.format(whole)}.${fraction}` : wholeNumber.format(whole);
}

export function createWeddingConditionDraft(input?: EstimateInput): WeddingConditionDraft {
  const date = input?.conditions.weddingDate;
  const [year = "", month = ""] = date?.kind === "month" ? date.month.split("-") : [];
  return {
    regionId: input?.conditions.regionId ?? null,
    guestCount: input?.conditions.guestCount ?? null,
    weddingDate: {
      kind: date?.kind ?? null,
      date: date?.kind === "exact" ? date.date : "",
      year,
      month,
    },
    budget: {
      text: input?.budget == null ? "" : formatBudget(input.budget),
      undecided: input?.budget === null,
    },
  };
}

function readWeddingDate(value: WeddingDateDraft): WeddingDate | null {
  if (value.kind === "undecided") return { kind: "undecided" };

  if (value.kind === "month" && /^[0-9]{4}$/.test(value.year) && value.year !== "0000" && /^(0[1-9]|1[0-2])$/.test(value.month)) {
    return { kind: "month", month: `${value.year}-${value.month}` };
  }

  if (value.kind === "exact" && /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(value.date) && !value.date.startsWith("0000-")) {
    const date = new Date(`${value.date}T00:00:00Z`);
    if (!Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value.date) {
      return { kind: "exact", date: value.date };
    }
  }

  return null;
}

function readBudget({ text, undecided }: BudgetDraft): Won | null | undefined {
  const value = text.trim();
  if (undecided || !value) return null;

  const parts = /^(\d+|\d{1,3}(?:,\d{3})+)(?:\.(\d{1,4}))?$/.exec(value);
  if (!parts) return undefined;

  const [, whole, fraction = ""] = parts;
  const amount = Number(`${whole.replaceAll(",", "")}${fraction.padEnd(4, "0")}`);
  return Number.isSafeInteger(amount) ? amount : undefined;
}

type WeddingConditionValidation =
  | { input: EstimateInput; errors?: never }
  | { input?: never; errors: WeddingConditionErrors };

export function prepareWeddingConditionInput(draft: WeddingConditionDraft): WeddingConditionValidation {
  const weddingDate = readWeddingDate(draft.weddingDate);
  const budget = readBudget(draft.budget);
  if (!draft.guestCount || !weddingDate || budget === undefined) {
    return {
      errors: {
        guestCount: draft.guestCount ? undefined : "하객 수를 선택해 주세요.",
        weddingDate: weddingDate ? undefined : "예식 시기를 확인해 주세요.",
        budget: budget === undefined ? "예산을 원 단위로 변환할 수 있는 금액으로 입력해 주세요." : undefined,
      },
    };
  }

  return { input: { conditions: { regionId: draft.regionId, guestCount: draft.guestCount, weddingDate }, budget } };
}
