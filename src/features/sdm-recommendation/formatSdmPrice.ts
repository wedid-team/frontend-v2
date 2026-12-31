import type { SdmBudgetTier } from "@/types/estimate";
import type { Won, WonRange } from "@/types/money";

const wonPerManwon = 10_000;
const numberFormat = new Intl.NumberFormat("ko-KR");

function formatAmount(won: Won, unit: "만" | "만원" = "만원") {
  if (won % wonPerManwon === 0) return `${numberFormat.format(won / wonPerManwon)}${unit}`;
  return `${numberFormat.format(won)}원`;
}

export function formatSdmBudgetTier({ min, max }: SdmBudgetTier) {
  if (min === null) return max === null ? "예산 범위 정보 없음" : `${formatAmount(max)} 이하`;
  if (max === null) return `${formatAmount(min)} 이상`;
  if (min !== max && min % wonPerManwon === 0 && max % wonPerManwon === 0) {
    return `${numberFormat.format(min / wonPerManwon)} ~ ${formatAmount(max)}`;
  }
  return formatSdmPriceRange({ min, max });
}

export function formatSdmPriceRange(range: WonRange | null) {
  if (range === null) return "가격 정보 없음";
  if (range.min === range.max) return formatAmount(range.min);
  return `${formatAmount(range.min, "만")} ~ ${formatAmount(range.max)}`;
}

export function formatSdmStartingPrice(won: Won | null) {
  return won === null ? "가격 정보 없음" : `${formatAmount(won, "만")}~`;
}
