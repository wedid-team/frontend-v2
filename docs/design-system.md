# Wedid 디자인 시스템 사용 가이드

페이지에서는 공통 UI를 조합한다. 새 스타일이 필요하면 먼저 [전역 토큰](../src/app/globals.css), [공통 UI](../src/components/ui), [등록 SVG](../public/icons)를 확인한다. 기존 역할과 값이 같은 토큰·컴포넌트·에셋을 페이지에 복제하지 않는다. 레이아웃의 너비와 배치처럼 사용하는 곳에서 결정하는 값은 `className`으로 전달하고, 공통 스타일을 변경해야 할 때는 Figma 노드와 적용 범위를 함께 검토한다.

## 컬러

Figma 팔레트의 63개 스와치에서 중복 흰색을 합친 고유 색상 60개가 현재 CSS 토큰과 일치한다. 반투명 값은 Figma의 불투명도를 CSS 8자리 HEX로 변환한 값이다. `bg-wedid-*`, `text-wedid-*`, `border-wedid-*`를 필요한 속성에 사용한다. [Figma 컬러][figma-colors]

| 용도 | 사용 기준 |
| --- | --- |
| 주요 액션 | Button에서 `primary-400` 기본, `primary-500` Hover, `primary-600` Pressed를 제공한다. 페이지에서는 버튼 변형을 선택한다. |
| 화면·텍스트·테두리 | 흰 표면은 `common-white`, 중립 배경과 텍스트·경계선은 Figma에 지정된 `gray-*` 단계로 배치한다. |
| 상태와 서비스 색 | 예산 상태는 `BudgetFitBadge`를 사용한다. `success`, `secondary`, `danger`, `warning`, `kakao` 계열은 해당 노드의 의미와 지정 색상을 따른다. |
| 투명 레이어 | 사진 위 배지는 `alpha-white-92`, Dialog 배경의 가림막은 `alpha-black-50`을 사용한다. |

## 타이포그래피

루트 [레이아웃](../src/app/layout.tsx)이 로컬 Pretendard Variable을 `next/font/local`로 적용한다. 아래 13개 `text-wedid-*` 유틸은 Figma 견본의 크기·굵기·행간·자간과 일치한다. 색상은 별도 `text-wedid-{color}` 유틸로 지정하고 [cn()](../src/utils/cn.ts)으로 결합한다. Landing과 Doc 전용 스타일은 해당 Feature가 관리한다. [Figma 타이포그래피][figma-type]

| `text-wedid-` 뒤 이름 | 크기 / 행간 | 굵기 | 자간 |
| --- | --- | --- | --- |
| `heading-32` | 32 / 44px | 600 | −2% |
| `heading-24` | 24 / 34px | 500 | −1.5% |
| `title-20` | 20 / 30px | 600 | −1% |
| `title-17` | 17 / 26px | 600 | −0.5% |
| `title-16` | 16 / 24px | 600 | −0.2px |
| `body-15` | 15 / 24px | 400 | −0.2% |
| `body-14` | 14 / 22px | 400 | −0.2% |
| `button-20` | 20 / 24px | 600 | −0.3% |
| `button-16` | 16 / 24px | 500 | −0.3% |
| `label-14` | 14 / 20px | 500 | −0.2% |
| `label-14-strong` | 14 / 20px | 600 | −0.2px |
| `caption-13` | 13 / 20px | 400 | 0% |
| `caption-12` | 12 / 18px | 400 | 0% |

`Small` 버튼과 24px Badge의 12 / 16px·500, Pill 버튼의 16 / 20px·600은 해당 컴포넌트 전용 규격이다. 해당 구현에만 행간·굵기 차이를 반영한다. 일반 본문과 제목에서는 표의 유틸을 사용한다. [Figma Button][figma-button] · [Figma Badge][figma-badge]

## 공통 UI

| 컴포넌트 | 사용 기준 |
| --- | --- |
| [Icon](../src/components/ui/Icon.tsx) | 등록된 `name`과 필요한 `size`를 지정한다. 글자와 같은 색이 필요한 `ui/*` 아이콘은 `monochrome`을 사용한다. 주변 텍스트나 버튼이 이미 이름을 제공하면 아이콘은 장식으로 둔다. |
| [Button](../src/components/ui/Button.tsx) | 기본 액션은 `primary`, 같은 높이의 보조 액션은 `secondary-large`, 소형 액션은 용도에 맞는 기존 변형을 사용한다. Figma 예시 높이는 Primary·Secondary Large 56px, Secondary·Secondary Icon·Pill·Ghost Icon 44px, Small 28px, Chip 36px다. 큰 두 변형의 아이콘 간격은 8px이다. `w-83`은 332px 샘플 기본값이며 배치에서 `className`으로 너비를 조정할 수 있다. `href`는 이동, `disabled`는 버튼 액션에서 사용한다. [Figma Button][figma-button] |
| [IconButton](../src/components/ui/IconButton.tsx) | 아이콘 단독 액션에 `label`을 제공한다. 짝꿍 초대 닫기는 `surface` 기본 크기 36px와 아이콘 18px를 사용한다. 사진 저장 예시에서 확인한 작은 규격은 34px와 아이콘 18px다. 토글은 `aria-pressed`로 상태를 전달한다. [Figma 초대 팝업][figma-invite] · [Figma 사진 저장][figma-photo] |
| [Dialog](../src/components/ui/Dialog.tsx) | `open`과 `onOpenChange`로 제어하고, 제목과 설명, 일러스트, 액션을 조립한다. 확인 팝업은 데스크톱에서 너비 440px, 반경 32px, 좌우 28px 여백, 액션 간격 12px다. 설명은 기본 384px 범위를 쓰며 완료 취소처럼 360px로 제한된 디자인은 `className="[--dialog-description-width:360px]"`로 지정한다. 그림자는 CSS box-shadow 기준 `0 24px 48px`와 `#17211c2e`를 쓴다. [Figma 확인 팝업][figma-dialog] |
| [Badge·BudgetFitBadge](../src/components/ui/Badge.tsx) | 추천 표시에는 24px `Badge`, 예산 적합도에는 36px `BudgetFitBadge`를 사용한다. `neutral`은 Figma와 같이 아이콘을 표시하지 않는다. 내용에 따라 너비가 달라진다. [Figma Badge][figma-badge] · [Figma 예산 상태][figma-budget] |

Button의 Default·Hover·Pressed와 Primary의 Disabled는 디자인 시스템에 명시되어 있다. 키보드 `focus-visible` 표시와 IconButton의 일반 토글·Disabled 표시는 기존 코드의 동작 기준이다. `/dev/ui`에서 렌더링과 상태를 확인할 수 있다. [검증 페이지](../src/app/dev/ui/page.tsx)

### 입력 및 선택

| 컴포넌트 | 사용 기준 |
| --- | --- |
| [Input](../src/components/ui/Input.tsx) · [Field](../src/components/ui/Field.tsx) | 56px 텍스트 입력은 `Input`을 사용한다. `Field`는 고유한 `id`, `label`, 선택적인 `description`·`error`를 받아 입력에 전달할 접근성 속성을 제공한다. [텍스트 입력](https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-9203) · [오류 도움말](https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1407-94650) |
| [Select](../src/components/ui/Select.tsx) | `<option>`을 전달한다. 기본 높이는 56px, `size="compact"`는 44px이다. 펼친 옵션 목록은 브라우저 기본 UI를 사용한다. [기본 선택](https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-9174) · [컴팩트 선택](https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-9180) |
| [Checkbox](../src/components/ui/Checkbox.tsx) · [Radio](../src/components/ui/Radio.tsx) | Checkbox는 24px 원형 표시를 사용한다. 라벨이 화면에 별도로 배치되면 `aria-labelledby` 또는 `aria-label`을 지정한다. 같은 Radio 그룹은 `name`을 공유하고 각 `value`를 다르게 지정한다. [로드맵 체크](https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-9222) · [라디오 옵션](https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1407-93333) |

입력값·선택값은 HTML 속성과 이벤트로 전달한다. 검증 규칙과 오류 문구는 해당 Feature에서 정한다. [사용 예시](../src/app/dev/ui/FormControlsPreview.tsx)

### 오버레이 및 피드백

| 컴포넌트 | Props와 사용 기준 |
| --- | --- |
| [Drawer](../src/components/ui/Drawer.tsx) | `open`과 `onOpenChange`로 제어한다. `title`, 선택적인 `description`, `children`, `actions`로 조립한다. 데스크톱은 오른쪽 480px 흰 패널, 좌우 32px, `gray-900` 48% 딤을 쓴다. 콘텐츠가 길면 패널 안에서 본문과 하단 액션까지 스크롤한다. [예상 비용 결과](https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-3219) · [내 정보](https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-6156) |
| [Toast](../src/components/ui/Toast.tsx) | `open`, `message`, `variant`(`success`, `error`, `info`)를 전달한다. 재시도처럼 필요한 경우 `action`에 `label`과 `onClick`을 전달한다. 화면마다 하단 여백이 달라 배치와 노출 종료 시점은 호출부가 정한다. [복사 완료](https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-5793) · [저장 실패](https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-3901) · [비교함 안내](https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-5706) |

Drawer의 Escape와 닫기 버튼은 `onOpenChange(false)`로 요청한다. 미저장 내용 확인이 필요한 Feature는 `open`을 유지한 채 자체 확인 흐름을 처리한다. 하단 액션과 폼 제출도 호출부에서 상태를 제어한다.

Toast는 페이지에 먼저 렌더링한 뒤 `open`과 메시지를 갱신한다. 성공·안내는 `status`, 실패는 `alert`로 알린다. 자동 종료 시간과 중복 처리 기준은 제품 정책 확인 후 적용한다. Drawer와 Toast는 [검증 예시](../src/app/dev/ui/OverlayFeedbackPreview.tsx)에서 조작할 수 있다.

공통 Tabs는 보류한다. A의 조건 입력은 56px 분할 선택이고 C의 탐색·비교는 44px 유형 탐색이며, 같은 44px 사례도 배경과 간격이 다르다. [조건 분할 선택](https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-3219) · [비교 유형 탭](https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1407-98755)

### 결혼 조건 입력

- A의 첫 방문 설문은 지역·하객 수의 `Radio`와 날짜 선택 타일을 화면에서 조립한다. [WeddingDateField](../src/features/wedding-conditions/WeddingDateField.tsx)는 선택된 예식 시기의 날짜 또는 연·월 입력을, [BudgetInput](../src/features/wedding-conditions/BudgetInput.tsx)은 만 원 입력 문자열과 예산 미정을 관리하는 UI를 제공한다. 둘 다 `value`와 `onChange`로 제어한다. 일자 선택은 브라우저의 날짜 입력을 사용한다. [첫 질문](https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-2984) · [두 번째 질문](https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-3028)
- A의 예상 비용 결과·내 정보와 B의 홈은 [WeddingConditionDrawer](../src/features/wedding-conditions/WeddingConditionDrawer.tsx)를 사용한다. `open`, `onOpenChange`, `submitLabel`과 [WeddingConditionForm](../src/features/wedding-conditions/WeddingConditionForm.tsx)의 `value`, `options`, `onChange`, `onSubmit`을 전달한다. 지역·하객·연·월 옵션에는 기존에 선택된 값의 라벨도 포함한다. `errors`로 입력·저장 오류를 표시하고, 저장 중에는 `disabled` 또는 `submitDisabled`를 적용한다. 닫기, 저장 성공·실패 처리는 호출부가 결정한다. [내 정보 Drawer](https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-6156) · [홈 진입점](https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-4774)
- [초안 변환](../src/features/wedding-conditions/weddingConditionDraft.ts)의 `createWeddingConditionDraft`에 기존 조건과 예산을 넘기면 편집 초안을 만든다. `prepareWeddingConditionInput`이 제출 가능한 날짜와 안전한 원 단위 정수를 확인해 `EstimateInput`을 반환한다. 예식 시기 미입력과 `undecided`는 구분한다. 예산 문자열과 미정 체크는 초안에 유지하며, 원 단위 금액이 없는 제출값은 계약에 따라 `null`로 전달한다. [사용 예시](../src/app/dev/ui/WeddingConditionsPreview.tsx)

### 스드메 예산대와 추천 조합

- 공개 경로 `@/features/sdm-recommendation`의 [SdmRecommendation](../src/features/sdm-recommendation/SdmRecommendation.tsx)에 `tiers`, `results`, `selectedTierId`, `onTierChange`를 전달한다. A 예상 비용 결과는 `variant="estimate"`, B 계약 단계는 `variant="roadmap"`을 사용한다. 결과는 선택된 예산대 ID로 찾으며, 예상 범위는 `estimatedRange`에서 읽는다. [A 디자인](https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-3366) · [B 디자인](https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-4355)
- [SdmBudgetSelector](../src/features/sdm-recommendation/SdmBudgetSelector.tsx)의 `recommendedTierId`와 `artworkByTier`는 호출부가 제공한다. [SdmCombinationCard](../src/features/sdm-recommendation/SdmCombinationCard.tsx)는 `combination`, `expanded`, `onExpandedChange`, 선택적인 `priceNote`를 받는다. 섹션 단위로 조립할 때는 현재 결과의 배열 순서에 맞춰 `expandedCombinationIndexes`와 `onCombinationExpandedChange`를 관리한다.
- 금액과 조합의 조회는 각 Feature에서 연결한다. 선택 이벤트는 예상 비용과 추천을 표시할 예산대를 전달한다. 실제 계약 금액과 로드맵 진행은 해당 Feature의 변경 계약을 따른다. 가격이 `null`인 경우, 조회 결과에 조합이 없는 경우, 결과 자체가 없는 경우를 구분해 표시한다. [A·B 검증 예시](../src/app/dev/ui/SdmRecommendationPreview.tsx)

## 공통 레이아웃 규격

아래 값은 STEP 1에서 확인한 1440px 데스크톱 프레임 기준이다. 화면에 따라 달라지는 세로 여백과 컬럼 구성은 해당 화면의 근거를 적용한다. 구현과 페이지 조립 기준은 [공통 레이아웃 사용 규약](./layout.md)을 따른다.

| 영역 | 확인된 규격 |
| --- | --- |
| Sidebar | 너비 232px. 홈의 사이드바는 상단 24px, 좌우 16px 패딩, 그룹 간격 24px, 탐색 항목 간격 4px. 흰 표면과 `gray-100` 경계선. [홈][figma-home] |
| TopBar | Sidebar 옆 영역 1208px에서 높이 64px, 좌우 패딩 32px. 홈 예시의 두 컨트롤은 높이 44px, 위 여백 10px, 반경 12px, `gray-100` 경계선과 `0 2px 8px rgba(18, 26, 23, 0.06)` 그림자. [홈 TopBar][figma-topbar] |
| 콘텐츠 영역 | Sidebar 오른쪽 영역에서 좌우 32px를 사용해 폭 1144px. 탐색의 Content 프레임은 `x=264`, `y=88`이며 상단 카드가 더 위로 배치되는 예시가 있다. 홈·내 정보 본문은 Hero 이후 32px 간격으로 시작한다. [예식장 목록][figma-venue] · [스튜디오 목록][figma-studio] · [홈][figma-home] · [내 정보][figma-account] |
| 컬럼과 목록 | 로드맵 본문 `768 + 16 + 360px`, 컬럼 안 카드 간격 20px. 내 정보 상단은 `562 + 20 + 562px`. 업체 목록의 대표 행은 높이 168px, 같은 그룹의 행 간격은 12px. [로드맵][figma-roadmap] · [내 정보][figma-account] · [예식장 목록][figma-venue] |
| 카드와 그림자 | 로드맵 진행 리스트는 반경 16px, 패딩 32px, 내부 간격 20px. 홈 일정·업체 목록·내 정보 카드도 대표 반경 16px. 예식장 필터 카드는 별도 `0 4px 16px rgba(23, 15, 18, 0.06)` 그림자를 쓴다. [로드맵][figma-roadmap] · [홈][figma-home] · [예식장 필터][figma-filter] · [내 정보][figma-account] |

## 미확정 디자인 정책

- 모바일·태블릿 분기, Sidebar 접힘, 넓은 화면에서의 콘텐츠 최대 너비는 미확정이다. 현재 데스크톱 대표 노드 기준으로 Sidebar와 TopBar는 문서와 함께 스크롤한다.
- IconButton의 44px `lg`와 일반 `ghost`·토글·Disabled의 제품별 적용 범위는 확인이 필요하다. 사진 저장의 On은 `danger-500` 배경과 흰 채움 하트가 있는 별도 사례이며 현재 일반 `aria-pressed` 스타일의 기준으로 적용하지 않는다.
- Button의 Primary 외 Disabled 스타일, 컴포넌트별 Figma Focus 시각 규격, `selected` 유지가 필요한 각 컨트롤의 표현은 확정 후 해당 변형에 반영한다.
- Radius·그림자·간격 값은 현재 확인한 컴포넌트와 화면에 적용한다. 화면별 차이와 공통 토큰에 필요한 범위는 레이아웃 설계 시 확인한다.

[figma-colors]: https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1407-91455
[figma-type]: https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1407-91723
[figma-button]: https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1407-92164
[figma-badge]: https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1407-92254
[figma-budget]: https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1407-92263
[figma-invite]: https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1439-108555
[figma-photo]: https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=677-17873
[figma-dialog]: https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1407-93698
[figma-home]: https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-4760
[figma-topbar]: https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-4765
[figma-venue]: https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-5558
[figma-studio]: https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-6191
[figma-account]: https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-6094
[figma-roadmap]: https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-3671
[figma-filter]: https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-5572
