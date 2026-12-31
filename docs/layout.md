# Wedid 공통 레이아웃 사용 규약

## 조립과 책임

| 위치 | 역할과 입력 |
| --- | --- |
| [서비스 라우트 레이아웃](<../src/app/(app)/layout.tsx>) · [AppShell](../src/components/layout/AppShell.tsx) | 모든 서비스 라우트에 Sidebar·TopBar·`main` 적용. `children`은 담당 페이지 콘텐츠, `profile`과 `onLogout`은 선택 입력 |
| [Sidebar](../src/components/layout/Sidebar.tsx) · [SidebarNavigation](../src/components/layout/SidebarNavigation.tsx) | 홈, 준비 로드맵, 예산 관리. 로드맵과 업체 하위 경로는 준비 로드맵을 활성화하고 내 정보는 세 메뉴를 일반 상태로 둠 |
| [TopBar](../src/components/layout/TopBar.tsx) · [RouteBreadcrumb](../src/components/layout/RouteBreadcrumb.tsx) | 현재 경로와 프로필 메뉴 배치. [공통 경로 표기](../src/components/layout/navigation.ts)에서 단계 이름과 업체 목록·상세·비교 표기를 관리 |
| [ProfileMenu](../src/components/layout/ProfileMenu.tsx) | `profile.displayName`과 선택적인 `profile.partnerConnected` 표시, `/profile` 이동, 연결된 `onLogout` 호출. 입력이 없으면 계정 정보·연결 상태를 생략하고 내 정보 이동만 활성화 |
| [공개 라우트 레이아웃](<../src/app/(public)/layout.tsx>) · [PublicHeader](../src/components/layout/PublicHeader.tsx) | `/`의 로그인·비용 계산과 법률 문서의 돌아가기를 구분. `onLogin`이 제공될 때 로그인 버튼을 활성화 |

공통 배치는 Server Component에 둔다. 경로에 반응하는 탐색·TopBar·공개 헤더와 상태를 여닫는 프로필 메뉴는 Client Component다. 사용자 액션 콜백은 후속 연동에서 Client Component 경계를 통해 전달한다. `(flow)`와 `dev/`는 서비스 레이아웃의 적용 범위 밖이다.

## 페이지 콘텐츠 규격

- 데스크톱은 Sidebar 232px, TopBar 높이 64px, 콘텐츠 좌우 32px를 사용한다. 1440px에서 콘텐츠 폭은 1144px, 1280px에서는 984px다. 페이지는 배정된 가변 폭 안에서 콘텐츠를 조립하고, Sidebar·TopBar와 같은 역할의 외곽 스타일을 추가하지 않는다.
- 업체 비교 경로에서 공통 TopBar는 흰 배경과 하단 경계선, 왼쪽 16px·오른쪽 20px 여백을 사용한다. [예식장 비교 TopBar](https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-5913) · [스드메 비교 TopBar](https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-7181)
- `main`은 TopBar 바로 아래에서 시작한다. Hero, 카드, 제목 등의 세로 간격은 해당 Feature의 Figma 근거를 따른다. 넓은 표나 비교 카드처럼 가로 이동이 필요한 경우 해당 영역에서만 스크롤을 제공한다.
- Sidebar와 TopBar는 문서와 함께 스크롤하며 Sidebar 배경은 콘텐츠 높이까지 이어진다. 앱 레이아웃에서 별도의 높이 고정·중첩 세로 스크롤을 만들지 않는다.
- 공개 헤더는 데스크톱 높이 72px와 좌우 60px를 기준으로 한다. 비용 계산 버튼은 `/estimate`로 이동한다. 법률 문서 돌아가기는 현재 `/`로 이동한다.

## 확인 또는 연동이 필요한 항목

- 준비 로드맵 메뉴는 기본 진입점인 첫 단계를 연다. 활성 계획에 따른 진입 단계, 업체 상세에 표시할 실제 업체명, 실제 사용자 정보·인증·로그아웃, 법률 문서에서 방문 문맥에 따른 복귀는 연동 시 확정한다.
- 모바일 Sidebar 전환, TopBar 고정과 스크롤 정책 변경, 넓은 화면의 콘텐츠 상한은 추가 디자인 확인이 필요하다.

참조한 대표 프레임 [홈 Sidebar](https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-4761) · [홈 TopBar](https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-4765) · [업체 목록 TopBar](https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-5560) · [프로필 메뉴](https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-6141) · [공개 메인 헤더](https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-3493) · [법률 문서 헤더](https://www.figma.com/design/4uJLQ7PqAXgVzzWLmDRV8g/WEDID?node-id=1626-3428)
