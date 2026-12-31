# Wedid 공통 Mock 사용 가이드

공통 Mock은 A·B·C가 백엔드 연결 전에 화면과 데이터 흐름을 개발할 때 쓰는 가상 데이터다. 개발·테스트 코드에서 시나리오를 명시해 사용한다. `session()`의 상태는 화면 표시용이며 실제 인증·인가 판단에 사용할 수 없다. 제품 라우팅과 인증 흐름에는 연결하지 않는다.

## 대표 시나리오

| 시나리오 | 조회 결과 |
| --- | --- |
| `guest` | 비로그인. 계산 결과 예시와 업체 목록을 조회할 수 있음 |
| `no-plan` | 로그인 상태를 표현하는 가상 사용자. 활성 계획 ID는 `null` |
| `paired-plan` | 짝꿍과 공유하는 활성 계획, 설정 예산·예상 비용·로드맵·할 일. 업체 슬롯은 비어 있음 |
| `vendor-selected` | 예식장 슬롯에 `pendingSelection`이 있고 `actualContract`는 `null` |
| `contract-completed` | 예식장·스드메 계약 정보가 있고 해당 단계가 완료됨. 카탈로그 업체와 직접 입력 업체 예시를 포함 |

## 조회 인터페이스

[fixtures.ts](../src/api/mocks/fixtures.ts)가 가상 사용자·계획·업체의 공통 원본이다. [createMockDataQueries](../src/lib/mock-data-queries.ts)는 기존 [QueryProvider](../src/providers/QueryProvider.tsx)에서 사용할 TanStack Query 옵션을 반환한다.

| 옵션 함수 | 사용처 |
| --- | --- |
| `session()`, `profile(userId)`, `activePlan(userId)` | 공통 사용자 문맥과 활성 계획 확인 |
| `planDetail(userId, planId)`, `planEstimate(userId, planId)` | 계획 조건·예산·멤버와 계산 당시 예상 비용 |
| `roadmap(userId, planId)`, `tasks(userId, planId)`, `vendorSlots(userId, planId)` | B 홈·로드맵·계약·예산, C의 계약 입력 전달 문맥 |
| `vendors()` | A 추천과 C 업체 탐색에 사용하는 가상 업체 목록 |
| `previewEstimate()`, `sdmRecommendations()` | A 결과 화면과 B 스드메 단계에 쓰는 고정 예시. 입력을 받아 재계산하는 기능은 포함하지 않음 |

```ts
import { createMockDataQueries } from "@/src/lib/mock-data-queries";

const queries = createMockDataQueries("vendor-selected");
const session = await queryClient.fetchQuery(queries.session());

if (session.kind === "authenticated") {
  const { planId } = await queryClient.fetchQuery(queries.activePlan(session.userId));

  if (planId !== null) {
    await queryClient.fetchQuery(queries.vendorSlots(session.userId, planId));
  }
}
```

Client Component에서는 옵션을 그대로 `useQuery`에 전달할 수 있다. 계획 조회는 세션과 활성 계획이 확인된 하위 컴포넌트에서 시작한다. 다른 사용자의 ID나 다른 시나리오의 계획 ID로 조회하면 Mock 오류가 발생한다. 키에는 `mock`과 시나리오가 먼저 붙고, 그 뒤에 공통 사용자·계획 키를 사용한다.

## 변경 인터페이스

조회에 사용한 것과 같은 QueryClient·시나리오·사용자로 [createMockDataChanges](../src/lib/mock-data-changes.ts)를 만든다. Client Component에서는 기존 Provider의 `useQueryClient()`로 클라이언트를 얻고, 변경 함수는 화면 이벤트에서 직접 호출하거나 `useMutation`의 `mutationFn`으로 사용한다.

```ts
import { createMockDataChanges } from "@/src/lib/mock-data-changes";

const changes = createMockDataChanges("vendor-selected", queryClient, userId);
await changes.updatePlanSettings({ planId, kind: "budget", amount: 28_000_000 });
await changes.selectVendorForContract({ planId, vendorType: "venue", vendorId });
await changes.saveActualContract({
  planId,
  vendorType: "venue",
  kind: "confirm-selection",
  vendorId,
  amount: 16_000_000,
});
```

변경은 해당 QueryClient의 시나리오별 메모리에 기록된다. 같은 클라이언트로 재조회하면 변경값을 읽고, 새 클라이언트는 fixture에서 시작한다. 서버에서 조회 옵션을 실행할 때는 요청마다 별도의 QueryClient를 사용한다. 설정 변경은 `planDetail`, 업체 선택과 계약 저장은 `vendorSlots`의 정확한 키만 갱신한다. 자세한 입출력과 보류 정책은 [이벤트 계약](./event-contract.md)을 따른다.

## 사용 규약과 실 API 전환

- 팀에서 함께 쓰는 가상 데이터가 필요하면 공통 원본에 추가한다. 페이지별 공유 Mock이나 전역 Store에 같은 데이터를 복제하지 않는다. 조회 결과는 읽기 전용으로 다루고 입력 중인 값은 해당 Feature에 둔다.
- API 명세가 확정되면 데이터 조회 모듈에서 공통 Axios로 가져온 응답을 도메인 타입으로 변환한다. 개발 조립 지점의 Mock 옵션 공급자를 교체하고, 화면은 같은 도메인 결과와 TanStack Query 소비 방식을 유지한다. 실제 조회는 Mock 접두 키 없이 [공통 Query 키](../src/lib/query-keys.ts)를 사용한다.
- `previewEstimate()`·`sdmRecommendations()`는 개발용 예시 조회다. 실제 조회 키는 계산 식별자, 계획과의 연결, 예산대 범위가 확정된 뒤 정한다.
