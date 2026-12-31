# Wedid 팀원용 개발 가이드

담당 URL의 `page.tsx`에서 Feature를 조립하고, 화면 상태와 동작은 담당 Feature에 둔다. 공유 기능은 아래 공개 경로를 사용한다. 페이지 진입점과 공통 기반이 마련되어 있으며, 실제 제품 동작의 구현 범위는 각 담당 작업에서 확인한다.

## 작업 전 읽을 문서

| 확인할 내용 | 문서 |
| --- | --- |
| 프로젝트 규칙, 의존성 방향, 공통 변경 절차 | [AGENTS.md](../AGENTS.md) |
| 담당 URL, 동적 세그먼트, 화면 이동 | [라우팅 규약](routing.md) |
| 레이아웃 적용 범위, 여백, 스크롤 | [공통 레이아웃 규약](layout.md) |
| 컬러·타이포그래피·에셋 및 공통 UI 상태 | [디자인 시스템](design-system.md) |
| 공유 타입, 값의 의미, 사용자·계획별 캐시 | [데이터 계약](data-contract.md) |
| 변경 책임, 성공·실패 처리, 갱신 범위 | [이벤트 계약](event-contract.md) |
| Mock 시나리오, 상세 조회 예시, API 전환 기준 | [공통 Mock 사용 가이드](mock-data.md) |

## 프로젝트 구조와 담당 범위

`@/`는 `src/`를 가리킨다. 의존성은 `app → features → 공통 영역` 방향으로 둔다. 다른 Feature의 내부 훅이나 Store에는 직접 접근하지 않는다.

```text
src/
├── app/               라우트 그룹, 페이지 진입점, 전역 스타일, dev/ui
├── features/          담당 기능과 공유 도메인 UI
├── components/ui/     공통 UI
├── components/layout/ 공통 서비스·공개 레이아웃
├── api/               Axios 인스턴스와 개발용 Mock 원본
├── lib/               공통 Query 키와 Mock 조회·변경
├── providers/         루트에서 사용하는 QueryProvider
├── types/             공유 도메인 타입
└── utils/             cn() 등 공통 유틸
public/                아이콘, 브랜드, 폰트, 일러스트
docs/                  계약 및 사용 규약
```

| 담당 | Feature 범위 | 연결할 URL |
| --- | --- | --- |
| A | 첫 방문, 비용 계산·결과, 로그인, 초대·짝꿍, 내 정보, 법률 문서 | `/`, `/estimate`, `/estimate/result`, `/invite/[token]`, `/profile`, `/terms`, `/privacy` |
| B | 홈, 준비 로드맵·할 일, 예식장·스드메 계약, 예산 관리 | `/home`, `/roadmap/[stage]`, `/budget` |
| C | 예식장·스드메 목록, 상세, 관심 업체, 비교 | `/vendors/[type]`, `/vendors/[type]/[vendorId]`, `/vendors/[type]/compare` |
| 공통 | UI 사용 예시와 상태 검증 | `/dev/ui` |

Feature 파일은 맡은 기능에 맞춰 `src/features/{feature}/`에 둔다. 담당 범위에서 실제 작업에 필요한 디렉터리만 구성한다. 로그인, 계약 입력, 필터 등 화면 상태는 해당 라우트에서 조립한다. 독립 URL과 동적 값은 기존 라우팅 규약을 따른다.

### 공통 레이아웃 사용

- `(app)`은 [AppShell](../src/components/layout/AppShell.tsx)을 자동 적용한다. 페이지는 콘텐츠만 렌더링한다. Sidebar, TopBar, 외곽 좌우 32px 여백과 문서 스크롤은 공통 레이아웃이 맡는다. 넓은 표나 비교 카드에 필요한 가로 스크롤은 해당 영역에서 처리한다.
- `(public)`은 [공개 헤더](../src/components/layout/PublicHeader.tsx)를 적용한다. `(flow)`와 `dev/`는 각 화면에서 콘텐츠 영역을 조립한다. 전체 라우트의 QueryProvider와 전역 스타일은 [루트 레이아웃](../src/app/layout.tsx)에서 적용한다.
- Route Group은 URL에 포함되지 않는다. 로그인 상태와 계획 권한에 따른 접근 제어는 인증 연동 시 적용한다.

## 공통 UI와 도메인 컴포넌트 사용

화면 개발 전에 아래 컴포넌트와 등록된 [아이콘](../src/components/ui/Icon.tsx)을 확인한다. 같은 역할의 UI를 중복 생성하지 않는다. 기존 토큰과 `@/utils/cn`의 `cn()`을 사용하고, 등록된 SVG는 `Icon`의 `name`과 `size`로 재사용한다. 공통 UI, 레이아웃, 토큰, 공유 타입 또는 공개 인터페이스를 바꿔야 하면 변경 근거와 소비하는 Feature에 미치는 영향을 정리해 구현 전에 프로젝트 책임자의 검토를 받는다.

| 공개 export | import 경로 | 사용처 |
| --- | --- | --- |
| `Button` | `@/components/ui/Button` | 텍스트 액션과 링크 |
| `IconButton` | `@/components/ui/IconButton` | 접근 가능한 이름을 가진 아이콘 단독 액션 |
| `Icon` | `@/components/ui/Icon` | 등록된 SVG |
| `Badge`, `BudgetFitBadge` | `@/components/ui/Badge` | 추천·상태 표시와 예산 적합도 |
| `Field` | `@/components/ui/Field` | 입력의 라벨, 설명, 오류 연결 |
| `Input` | `@/components/ui/Input` | 입력 필드 |
| `Select` | `@/components/ui/Select` | 기본 HTML 옵션 선택 |
| `Checkbox` | `@/components/ui/Checkbox` | 독립 선택과 해제 |
| `Radio` | `@/components/ui/Radio` | 같은 `name`을 쓰는 단일 선택 그룹 |
| `Dialog` | `@/components/ui/Dialog` | 확인·안내 팝업 |
| `Drawer` | `@/components/ui/Drawer` | 오른쪽에서 열리는 편집 패널 |
| `Toast` | `@/components/ui/Toast` | 성공·오류·안내 피드백 |

### 결혼 조건과 스드메

| 공개 export | import 경로 | 연결 방식 |
| --- | --- | --- |
| `WeddingConditionDrawer` | `@/features/wedding-conditions/WeddingConditionDrawer` | A 결과·내 정보와 B 홈에서 조건을 수정한다. `open`, `onOpenChange`, `submitLabel`과 폼 입력을 전달한다. |
| `WeddingConditionForm` | `@/features/wedding-conditions/WeddingConditionForm` | `id`, `value`, `options`, `onChange`, `onSubmit`을 전달한다. 검증된 제출값은 `EstimateInput`이다. |
| `WeddingDateField` | `@/features/wedding-conditions/WeddingDateField` | 예식일 또는 예식 연·월을 입력할 때 재사용한다. |
| `BudgetInput` | `@/features/wedding-conditions/BudgetInput` | 만 원 단위의 입력 문자열과 예산 미정 상태를 다룬다. |
| `createWeddingConditionDraft`, `prepareWeddingConditionInput` | `@/features/wedding-conditions/weddingConditionDraft` | 기존 조건을 편집 초안으로 변환하고 제출 가능한 입력을 확인한다. |
| `SdmRecommendation`, `SdmBudgetSelector`, `SdmCombinationCard` | `@/features/sdm-recommendation` | A는 `variant="estimate"`, B는 `variant="roadmap"`으로 섹션을 조립한다. 예산대와 결과, 선택·펼침 상태와 이벤트를 호출부에서 전달한다. |

조건 폼의 옵션과 저장 결과는 호출하는 Feature가 관리한다. 스드메 예산대 선택은 표시할 예상 비용과 추천 조합을 결정한다. 실제 계약 저장과 로드맵 상태 변경은 별도 계약을 따른다. [결혼 조건 사용 예시](../src/app/dev/ui/WeddingConditionsPreview.tsx) · [스드메 A·B 사용 예시](../src/app/dev/ui/SdmRecommendationPreview.tsx)

## Mock 조회와 변경 연결

- `@/lib/mock-data-queries`의 `createMockDataQueries(scenario)`가 Query 옵션을 제공한다. Client Component에서는 `useQuery(queries.session())`처럼 전달한다. 계획 상세·예상 비용·로드맵·할 일·업체 슬롯은 `session()`과 `activePlan(userId)`에서 확인한 `userId`, `planId`로 조회한다. A와 B의 스드메 예시는 `sdmRecommendations()`에서 읽는다.
- `@/lib/mock-data-changes`의 `createMockDataChanges(scenario, queryClient, userId)`에 조회와 같은 시나리오와 클라이언트를 전달한다. Client Component는 루트 Provider의 `useQueryClient()`를 사용한다. `updatePlanSettings`는 조건·설정 예산을 `planDetail`에, `selectVendorForContract`와 `saveActualContract`는 선택 후보·실제 계약을 `vendorSlots`에 반영한다. 저장 성공 후 이동이나 오버레이 닫기는 호출 화면에서 처리한다.
- Mock은 `development`와 `test`에서만 실행된다. Production에서는 두 팩터리 호출이 모두 오류를 발생시킨다. Mock 세션은 화면 검증용이다. 서버 렌더링에서는 요청별 QueryClient를 사용하고, 같은 도메인 데이터를 Feature별 Mock이나 전역 Store에 복제하지 않는다. [조회 구현](../src/lib/mock-data-queries.ts) · [변경 구현](../src/lib/mock-data-changes.ts)

예를 들어 개발·테스트 환경에서 현재 계획의 설정 예산이 같은 QueryClient에 반영되는지 확인할 수 있다.

```ts
import type { QueryClient } from "@tanstack/react-query";
import { createMockDataChanges } from "@/lib/mock-data-changes";
import { createMockDataQueries } from "@/lib/mock-data-queries";

async function previewBudgetChange(queryClient: QueryClient) {
  const scenario = "paired-plan";
  const queries = createMockDataQueries(scenario);
  const session = await queryClient.fetchQuery(queries.session());
  if (session.kind !== "authenticated") return;

  const { userId } = session;
  const { planId } = await queryClient.fetchQuery(queries.activePlan(userId));
  if (planId === null) return;

  const changes = createMockDataChanges(scenario, queryClient, userId);
  await changes.updatePlanSettings({ planId, kind: "budget", amount: 28_000_000 });
  return queryClient.fetchQuery(queries.planDetail(userId, planId));
}
```

실제 인증·API, 계산이나 추천의 재계산, 계획 접근 정책, 기존 계약의 업체 교체, 단계 완료 연계는 추가 합의가 필요한 영역이다. 기능에서 정책을 결정하기 전에 계약 문서의 미확정 항목을 확인한다. [데이터 계약](data-contract.md#미확정-정책) · [이벤트 계약](event-contract.md)

## `/dev/ui` 및 체크리스트

`npm run dev` 후 [공통 UI 검증 화면](http://localhost:3000/dev/ui)을 연다. `/dev/ui`는 `development` 환경에서만 열리며, 입력 예시와 상태 전환은 [검증 페이지 소스](../src/app/dev/ui/page.tsx)에서 확인할 수 있다. 공통 UI는 여기서 먼저 조작하고, 실제 담당 URL에서 배치와 데이터 연결을 확인한다.

### 시작 전

- [ ] `AGENTS.md`와 관련 설계 문서를 읽었다.
- [ ] 담당 라우트와 Feature 범위를 확인했다.
- [ ] 공통 UI, 도메인 컴포넌트, 토큰, 등록된 SVG를 찾아 재사용 범위를 확인했다.
- [ ] 데이터 계약과 이벤트 계약에서 원본과 변경 책임을 확인했다.

### 완료 전

- [ ] Mock에서 변경한 기능의 정상·빈 상태·실패와 사용자·계획 범위를 확인했다.
- [ ] 공통 UI는 `/dev/ui`에서 확인하고, 브라우저에서 실제 담당 URL의 주요 동작과 레이아웃을 확인했다.
- [ ] `npx eslint .`와 `npx tsc --noEmit`을 통과했다. 라우팅·렌더링·빌드 설정에 영향이 있으면 `npm run build`도 실행했다.
- [ ] `git diff --check`와 실제 변경 코드를 직접 검토해 중복 구현과 작업 범위 밖 변경을 확인했다.
