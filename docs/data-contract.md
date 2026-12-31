# Wedid 공통 데이터 계약

STEP 4에서 사용하는 프론트엔드 데이터 규약이다. 백엔드 응답은 API 명세가 확정된 뒤 API 모듈에서 도메인 타입으로 변환한다. 공통 타입 변경은 소비하는 Feature와 프로젝트 책임자가 검토한다.

## 공통 타입과 담당 영역

| 타입 파일 | 공유 모델 | 사용 영역 |
| --- | --- | --- |
| [session.ts](../src/types/session.ts) | `Session`, `UserProfile`, `UserId` | A 인증·내 정보, B·C 공통 사용자 문맥 |
| [wedding-plan.ts](../src/types/wedding-plan.ts) | `ActivePlan`, `WeddingPlan`, `WeddingConditions`, `WeddingDate` | A 계획 채택·조건 수정, B 홈·예산, C 탐색 기본값 |
| [money.ts](../src/types/money.ts) | `Won`, `WonRange` | A 계산, B 예산·계약, C 업체 가격 |
| [estimate.ts](../src/types/estimate.ts) | `EstimateInput`, `EstimateResult`, `SdmBudgetTier`, `SdmTierResult` | A 예상 비용 결과, B 스드메 예산대·추천 조합 |
| [roadmap.ts](../src/types/roadmap.ts) | `RoadmapStage`, `RoadmapTask`, `TaskAssignment` | B 홈·로드맵·예산 집계에 필요한 단계 상태 |
| [vendor.ts](../src/types/vendor.ts) | `VendorSummary`, `PublishedPrice`, `ReferenceMarketPrice`, `VendorContractHandoff`, `PlanVendorSlot`, `ActualContract` | A 업체 추천, B 계약·예산, C 업체 탐색·선택 |

A는 첫 방문·계산·인증·초대·내 정보, B는 홈·로드맵·계약·예산, C는 업체 탐색·상세·비교를 맡는다. 설문 초안, 초대 미리보기, 계약 입력 폼, 관심·비교 상태는 해당 Feature에서 모델링한다.

## 값과 원본의 규약

- `null`은 조회된 데이터에 값이 없음을, `[]`는 조회 결과 항목이 없음을 뜻한다. 조회 중과 조회 실패는 TanStack Query의 상태로 표현한다.
- 날짜는 `exact`의 `YYYY-MM-DD`, `month`의 `YYYY-MM`, `undecided`로 구분한다. 단계의 `recommendedWindow`는 예식일 전 일수 범위다. 일 단위 예식 D-day는 확정된 기준일이 있을 때 계산한다.
- 금액은 원 단위 안전한 정수를 사용하고 외부 입력을 변환할 때 검증한다. 설정 예산은 `WeddingPlan.plannedBudget`, 예상 비용은 계산 당시 `EstimateInput`에 연결된 `EstimateResult`와 `SdmTierResult`에서 읽는다. 업체 공개 가격, 참고 시세, 실제 계약 금액은 각각의 모델로 유지한다.
- `PlanVendorSlot`의 `pendingSelection`은 계약 입력으로 전달된 후보이며, `actualContract`는 저장된 계약이다. 교체 대기 중 두 값이 함께 존재할 수 있다. 후보 전달, 실제 금액 저장, 단계 완료는 각각의 변경으로 다룬다. 직접 입력 업체는 `manual`로 표현한다.
- 초대 미리보기의 진행 중인 할 일 수와 로드맵의 진행 중인 단계 수는 각각의 집계다. 미리보기의 D-day는 예식 기준이다. 진행률·남은 예산·가격 차이는 원본에서 계산한다.

## 상태 관리와 구현 경로

| 데이터 | 관리 위치 |
| --- | --- |
| 세션, 계획·멤버, 저장된 계약, 서버 계산 결과 | TanStack Query |
| 여러 화면에서 이어 쓰는 미저장 입력, 비교함 후보 | 필요한 경우 Feature의 Zustand Store |
| 화면 안에서 사용하는 입력, 탭, 다이얼로그 상태 | React 로컬 상태 |

- [공통 Axios 인스턴스](../src/api/api-client.ts)는 `apiClient`로 가져온다. 서버 주소와 인증 설정은 명세 확정 뒤 연결한다. 요청별 인증값이 필요해지면 공유 인스턴스의 기본값과 분리한다.
- [QueryProvider](../src/providers/QueryProvider.tsx)는 [현재 루트 레이아웃](../src/app/layout.tsx)의 페이지 콘텐츠를 감싼다. 브라우저에서는 `QueryClient`를 재사용하고 서버 렌더링에서는 별도로 생성한다.
- [queryKeys](../src/lib/query-keys.ts)는 세션·프로필·활성 계획, 계획 상세·예상 비용·로드맵·할 일·계약 슬롯, 업체 목록 키를 제공한다. `user(userId)`와 `plan(userId, planId)`는 범위 지정용 접두 키다. 활성 계획이 확인된 뒤 사용자 ID와 계획 ID로 계획 조회 키를 만든다.
- 계획을 전환할 때 이전 계획 데이터를 새 계획의 임시 표시값으로 사용하지 않는다. 로그아웃·사용자 변경·접근권 상실 시 해당 사용자 또는 계획 키 범위의 데이터와 임시 상태를 정리한다. 자세한 변경 규약은 [이벤트 계약](./event-contract.md)을 따른다.
- 개발·테스트에서 사용하는 공통 데이터와 조회 예시는 [Mock 사용 가이드](./mock-data.md)를 따른다.

## 미확정 정책

| 주제 | 확인할 내용 |
| --- | --- |
| 세션·계획·초대 | 인증 방식, 계획 채택·합류·연결 해제 시 기존 계획과 멤버 권한, 초대 유효기간과 미리보기 집계·공개 범위 |
| 조건·예산·추천 | 유효 입력 범위, 지역·하객 코드, 조건 또는 예산 변경 시 자동 재계산과 결과 보존, 스드메 예산대 경계와 선택 유지 |
| 계약·로드맵 | 업체 선택의 영속화, 교체 시 기존 금액·완료 상태 처리, 스드메 합계 수정, 권장 일정 기준 및 완료 취소 시 할 일 처리 |
| 관심·비교 | 사용자·계획 범위, 로그인 전 사용과 지속 저장, 가격 미공개·동률의 비교 기준 |
