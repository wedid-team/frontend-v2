import type { IconName } from "@/components/ui/Icon";
import type { StageKind } from "@/types/roadmap";

const ROADMAP_ENTRY = "/roadmap/budget-and-family-meeting";
const VENUE_STAGE = "/roadmap/venue-contract";
const SDM_STAGE = "/roadmap/studio-dress-makeup-contract";

export const STAGE_TITLES = {
  "budget-and-family-meeting": "예산 일정 합의 · 상견례",
  "venue-contract": "예식장 계약",
  "studio-dress-makeup-contract": "스드메 계약",
  "photo-and-honeymoon": "촬영 · 신혼여행 예약",
  invitations: "청첩장 전달",
  "final-check": "최종 점검",
} satisfies Record<StageKind, string>;

export const SIDEBAR_LINKS: ReadonlyArray<{
  href: string;
  label: string;
  icon: Extract<IconName, `ui/${string}`>;
  sections: readonly string[];
}> = [
  { href: "/home", label: "홈", icon: "ui/home", sections: ["home"] },
  { href: ROADMAP_ENTRY, label: "준비 로드맵", icon: "ui/route", sections: ["roadmap", "vendors"] },
  { href: "/budget", label: "예산 관리", icon: "ui/wallet", sections: ["budget"] },
];

export function getStageTitle(stage: string) {
  return Object.entries(STAGE_TITLES).find(([kind]) => kind === stage)?.[1];
}

type BreadcrumbItem = { label: string; href?: string };

export function getBreadcrumbs(pathname: string): BreadcrumbItem[] {
  const [, section, segment, vendorPage] = pathname.split("/");

  switch (section) {
    case "home":
      return [{ label: "홈" }];
    case "budget":
      return [{ label: "예산 관리" }];
    case "profile":
      return [{ label: "내 정보" }];
    case "roadmap": {
      const title = getStageTitle(segment);
      return title ? [{ label: "준비 로드맵" }, { label: title }] : [];
    }
    case "vendors": {
      const venue = segment === "venue";
      const candidates = venue ? "예식장 후보" : "스드메 후보";

      if (vendorPage) {
        return [
          { label: candidates, href: `/vendors/${segment}` },
          { label: vendorPage === "compare" ? "업체 비교" : "업체 상세" },
        ];
      }

      return [
        { label: venue ? "예식장 계약" : "스드메 계약", href: venue ? VENUE_STAGE : SDM_STAGE },
        { label: candidates },
      ];
    }
    default:
      return [];
  }
}
