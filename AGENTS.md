<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

<!-- BEGIN:wedid-agent-rules -->

## Wedid Development Rules

- 작업 전 [팀원용 개발 가이드](docs/development-guide.md)와 작업에 해당하는 설계 문서를 확인한다.

### Project Structure
- `src/app/`: 라우팅, 레이아웃 및 페이지 조립.
- `src/features/{feature}/`: 기능별 컴포넌트, 훅, API, Store, 타입, 유틸.
- `src/components/ui/`: 공통 UI 컴포넌트.
- `src/components/layout/`: 공통 레이아웃 컴포넌트.
- `src/hooks/`, `src/types/`, `src/utils/`, `src/constants/`, `src/stores/`: 여러 기능에서 공유하는 코드.
- `src/api/`, `src/lib/`, `src/providers/`: 공통 API 및 라이브러리 설정.
- 의존성 방향은 `app → features → 공통 영역`을 따르며 역방향 의존을 금지한다.
- 다른 feature의 내부 구현에 직접 의존하지 않으며 불필요한 디렉터리를 생성하지 않는다.

### Shared Components & Layout
- Header, Sidebar, Navigation 등 공통 레이아웃을 개별 페이지에서 재구현하지 않는다.
- 각 페이지는 지정된 Layout 내부의 콘텐츠 영역만 구현한다.
- 기존 공통 컴포넌트가 존재하면 반드시 사용하며 동일한 역할의 컴포넌트를 중복 생성하지 않는다.
- 공통 컴포넌트, Layout, 전역 스타일, 디자인 토큰 및 공통 설정을 승인 없이 수정하지 않는다.
- 공통 영역의 변경이 필요하면 구현 전에 변경 사유와 영향 범위를 보고한다.
- 사전에 정의된 라우팅, 페이지 진입점 및 Layout 구조를 임의로 변경하지 않는다.
- 기능 구현은 할당된 feature 내부에서 진행한다.
- 라우팅 및 공통 영역의 변경이 필요한 경우 사전에 협의한다.

### Naming Conventions
- 컴포넌트 및 컴포넌트 파일: PascalCase (`BudgetCard.tsx`)
- 훅, 유틸, Store, 변수, 함수: camelCase (`useBudgetStore.ts`)
- 타입 및 인터페이스: PascalCase (`WeddingPlan`)
- 상수: UPPER_SNAKE_CASE (`MAX_BUDGET`)
- 디렉터리 및 에셋: kebab-case (`first-visit`)
- Next.js 예약 파일명은 프레임워크 규칙을 따른다.
- Figma 레이어명, 노드 ID, 의미 없는 숫자 및 모호한 이름을 금지한다.

### Implementation
- 구현 전 기존 컴포넌트, 훅, 타입, 유틸, Store 및 에셋을 확인한다.
- 할당된 작업 범위 외의 기능 구현, 파일 수정, 리팩토링 및 의존성 추가를 금지한다.
- 대규모 코드를 일괄 생성하지 않고 기능 및 컴포넌트 단위로 분할하여 검증한다.
- 반복되는 UI와 독립적인 책임을 가진 UI는 컴포넌트로 분리하고 복잡한 로직은 훅 또는 유틸로 분리한다.
- 거대한 단일 컴포넌트와 과도한 추상화를 지양한다.
- Server Component를 기본으로 사용하고 필요한 경우에만 Client Component를 사용한다.
- Tailwind CSS와 기존 디자인 토큰을 사용하며 조건부 스타일 및 `className` 병합에는 공통 `cn()`을 사용한다.

### Figma & Assets
- Figma 생성 코드와 레이어 구조를 그대로 사용하지 않으며 디자인에 없는 요소를 임의로 추가하지 않는다.
- 기존 로컬 에셋 및 사용자가 제공한 에셋을 재사용하고 정적 에셋은 `public/`에서 관리한다.
- 원격 Figma URL, 임시 경로, 중복 다운로드 및 별도 다운로드 스크립트 생성을 금지한다.
- 기존 에셋과 아이콘을 임의로 재구현, 수정 또는 이름 변경하지 않는다.

### State Management & API
- 로컬 상태는 React, 클라이언트 전역 상태는 Zustand, 서버 상태는 TanStack Query로 관리한다.
- API 통신은 공통 Axios 인스턴스를 사용한다.
- 동일한 도메인 데이터의 중복 관리 및 기능별 독립 저장 구조 생성을 금지한다.
- 정의되지 않은 API 명세, 응답 데이터 및 비즈니스 정책을 임의로 생성하지 않는다.

### Code Quality
- `any`, 불필요한 타입 단언 및 타입 검사 우회를 금지한다.
- 절대경로 import (`@/`)를 우선 사용한다.
- 민감정보 하드코딩 및 불필요한 코드, import, 디버깅 로그를 금지한다.
- 작업 완료 전 `npx eslint .` 및 `npx tsc --noEmit`을 실행하고 작업으로 발생한 오류를 해결한다.

### Commit Convention
- `type: 작업 내용` 형식으로 한국어 커밋 메시지를 작성한다.
- Type: feat, fix, refactor, design, chore, docs, test, perf, rename, remove.
- 서로 관련 없는 변경사항을 하나의 커밋에 포함하지 않는다.

<!-- END:wedid-agent-rules -->
