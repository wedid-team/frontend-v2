# Wedid Frontend v2

Wedid는 결혼 준비 과정에서 발생하는 비용을 예측하고, 예산과 준비 진행 상황을 체계적으로 관리할 수 있도록 돕는 웨딩 플래닝 서비스입니다.

## Tech Stack

| Category | Stack |
| --- | --- |
| Framework | Next.js (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Client State | Zustand |
| Server State | TanStack Query |
| HTTP Client | Axios |
| Style Utility | clsx, tailwind-merge |
| Code Quality | ESLint, CodeRabbit |
| Deployment | Vercel |

## Getting Started

### Requirements

- Node.js 26.14.0
- npm
- Git

### Installation

```bash
git clone https://github.com/wedid-team/frontend-v2.git
cd frontend-v2
npm ci
```

### Development

```bash
npm run dev
```

http://localhost:3000

### Validation

```bash
npx eslint .
npx tsc --noEmit
npm run build
```

## Project Structure

```text
frontend-v2/
├── .github/             # GitHub 협업 설정
├── public/              # 정적 에셋
├── src/
│   ├── app/             # 라우팅, 레이아웃, 페이지 조립
│   ├── features/        # 기능별 독립 구현
│   ├── components/
│   │   ├── ui/          # 공통 UI 컴포넌트
│   │   └── layout/      # 공통 레이아웃 컴포넌트
│   ├── api/             # 공통 API 설정
│   ├── providers/       # 전역 Provider
│   ├── stores/          # 공통 전역 상태
│   ├── hooks/           # 공통 훅
│   ├── types/           # 공통 타입
│   ├── utils/           # 공통 유틸리티
│   ├── constants/       # 공통 상수
│   └── lib/             # 라이브러리 설정
├── AGENTS.md            # 프로젝트 개발 규칙
└── README.md
```

## Development Workflow

담당 라우트, 공통 컴포넌트의 import 경로, Mock 사용법과 검증 순서는 [팀원용 개발 가이드](docs/development-guide.md)에서 확인합니다.

1. Issue를 생성하고 작업 범위를 정의합니다.
2. 작업 브랜치를 생성합니다.
3. 할당된 feature 내부에서 기능을 구현합니다.
4. 변경된 코드와 실제 페이지의 동작을 직접 확인합니다.
5. Pull Request를 생성하고 코드 리뷰를 진행합니다.
6. 승인 후 Merge합니다.

### Development Rules

- 작업 전 `AGENTS.md`의 프로젝트 개발 규칙을 확인합니다.
- 사전에 정의된 라우팅, 공통 레이아웃 및 UI 컴포넌트를 사용합니다.
- 공통 영역의 변경이 필요한 경우 사전에 협의합니다.
- 담당 기능 외의 불필요한 변경을 지양합니다.

## Commit Convention

커밋 메시지는 `type: 작업 내용` 형식을 사용합니다.

| Type | Description |
| --- | --- |
| feat | 신규 기능 구현 |
| fix | 오류 및 버그 수정 |
| refactor | 기능 변경 없는 코드 개선 |
| design | UI 및 스타일 변경 |
| chore | 환경 및 프로젝트 설정 |
| ci | CI/CD 및 자동화 설정 |
| init | 프로젝트 및 기능 초기 설정 |
| docs | 문서 수정 |
| test | 테스트 코드 작성 |
| perf | 성능 개선 |
| rename | 파일 및 디렉터리 이름 변경 |
| remove | 파일 및 코드 제거 |

## Team

IT's TIME · Team Wedid
