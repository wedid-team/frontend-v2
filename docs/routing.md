# Wedid 라우팅 규약

라우트와 페이지 조립 파일은 `src/app/`에 둔다. `@/`는 `src/`를 가리킨다. 폰트·SVG 등 정적 파일은 저장소 루트의 `public/`에서 관리한다. [루트 레이아웃](../src/app/layout.tsx)은 기존 전역 CSS, Pretendard, 메타데이터, QueryProvider를 모든 그룹에 적용한다.

## Route Group

| 폴더 | 역할 |
| --- | --- |
| `(public)` | 공개 메인과 이용약관·개인정보처리방침 |
| `(flow)` | 비용 계산·계산 결과와 초대 합류. 각 흐름은 자체 화면 상태를 관리 |
| `(app)` | 홈·로드맵·예산·업체 탐색·내 정보. 공통 AppShell 적용 |
| `dev/` | `/dev/ui` 검증 페이지. 개발 환경에서만 접근 가능 |

괄호로 감싼 그룹명은 URL에 포함되지 않는다. `(public)`의 메인과 법률 문서에는 공개 헤더를 적용한다. 인증은 별도 단계에서 연결한다. [공통 레이아웃 사용 규약](./layout.md)

## URL과 담당 영역

| URL | 그룹 | 담당 | 진입점 |
| --- | --- | --- | --- |
| `/` | `(public)` | A | [메인][main] |
| `/terms` | `(public)` | A | [이용약관][terms] |
| `/privacy` | `(public)` | A | [개인정보처리방침][privacy] |
| `/estimate` | `(flow)` | A | [결혼 비용 계산][estimate]. 지역·하객과 예식 시기·예산 입력을 한 흐름으로 조립 |
| `/estimate/result` | `(flow)` | A | [예상 비용 결과][result] |
| `/invite/[token]` | `(flow)` | A | [초대 합류][invite] |
| `/profile` | `(app)` | A | [내 정보][profile] |
| `/home` | `(app)` | B | [서비스 홈][home] |
| `/roadmap/[stage]` | `(app)` | B | [로드맵 단계][roadmap] |
| `/budget` | `(app)` | B | [예산 관리][budget] |
| `/vendors/[type]` | `(app)` | C | [업체 목록][vendor-list] |
| `/vendors/[type]/[vendorId]` | `(app)` | C | [업체 상세][vendor-detail] |
| `/vendors/[type]/compare` | `(app)` | C | [업체 비교][vendor-compare] |
| `/dev/ui` | `dev/` | 공통 | [공통 UI 검증](../src/app/dev/ui/page.tsx) |

질문의 다음·이전, 로그인 팝업, 계획 선택, Drawer, 리스트·격자 전환, 필터·탭, 저장 실패·완료 등은 관련 페이지에서 처리한다. `/estimate`와 `/estimate/result`, 목록·상세·비교는 각각 독립 진입점으로 사용한다.

## 동적 경로와 이동

| 파라미터 | 규약 |
| --- | --- |
| `stage` | [StageKind](../src/types/roadmap.ts)의 `budget-and-family-meeting`, `venue-contract`, `studio-dress-makeup-contract`, `photo-and-honeymoon`, `invitations`, `final-check`. 범위 밖이면 `notFound()`로 처리한다. |
| `type` | [VendorType](../src/types/vendor.ts)의 `venue`, `studio`, `dress`, `makeup`. 업체 하위 경로 전체에 같은 검증을 적용한다. |
| `vendorId` | [VendorId](../src/types/vendor.ts)에 대응하는 불투명한 단일 URL 세그먼트. `compare`는 상세 ID 자리에 있는 비교용 고정 세그먼트로 예약한다. |
| `token` | 초대 합류에 필요한 불투명한 단일 URL 세그먼트. 토큰을 화면 텍스트나 로그에 기록하지 않는다. |

잘못된 단계나 업체 유형은 not-found 화면을 표시한다. 프로덕션에서 응답 스트리밍이 이미 시작된 경우 Next.js는 not-found 화면을 보내도 HTTP 상태를 200으로 유지할 수 있다.

일반 이동에는 Next.js `Link`를 사용한다. 저장 성공 등 조건이 붙은 이동은 호출 화면이 결과를 확인한 뒤 결정한다. URL을 만들 때는 동적 값을 세그먼트 단위로 인코딩한다. C에서 계약 입력으로 돌아가는 흐름은 예식장을 `/roadmap/venue-contract`, 스드메를 `/roadmap/studio-dress-makeup-contract`에 연결한다. 업체 선택 정보 전달은 [이벤트 계약](./event-contract.md)을 따른다.

## 페이지와 Feature의 책임

- `page.tsx` 및 세그먼트 레이아웃은 URL 파라미터 검증과 Feature 조립을 담당한다. 이번 단계는 진입점을 제공하며, 기존 `/`와 `/dev/ui`의 화면을 보존한다.
- 화면·입력 상태·데이터 조회와 변경 로직은 구현 시점에 담당 `src/features/{feature}/`에 배치한다. 서버 데이터를 전달하는 규약은 [데이터 계약](./data-contract.md)을 따른다.
- Route Group 이름은 권한을 결정하지 않는다. 로그인 여부나 계획 권한에 따른 접근 정책은 인증과 함께 적용한다.

## 미확정 정책

- 인증이 필요한 정확한 범위, 로그인 후 복귀 위치, 활성 계획이 없는 사용자와 초대 만료·이미 연결 상태의 이동 규칙
- `/estimate/result` 직접 진입·새로고침 시 결과 복원 기준과 이전 단계 복귀 동작
- 실제 `vendorId` 및 초대 `token`의 형식·존재 여부, 잘못된 링크의 서비스 안내 화면
- 비교 탭과 필터의 URL 반영 범위, 뒤로가기·새로고침 시 복원 기준
- 모바일 탐색 구조, 활성 계획에 따라 `준비 로드맵`에서 열릴 첫 단계, 법률 문서의 복귀 정책

[main]: https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-3492
[terms]: https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-3427
[privacy]: https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-3460
[estimate]: https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-2984
[result]: https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-3191
[invite]: https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-6032
[profile]: https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-6094
[home]: https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-4760
[roadmap]: https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-3670
[budget]: https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-4806
[vendor-list]: https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-5558
[vendor-detail]: https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-5758
[vendor-compare]: https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-5911
