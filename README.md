# owoonwan-frontend

owoonwan 피트니스 서비스의 프론트엔드 프로젝트입니다.  
Next.js(App Router) + React + TypeScript + Tailwind CSS로 구성되어 있으며, 기능(Feature) 단위 아키텍처를 사용합니다.

## 기술 스택

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Data**: TanStack Query, Axios

## 시작하기

```bash
# 의존성 설치
npm install

# 개발 서버 실행 (http://localhost:3000)
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm run start
```

## 주요 스크립트

| 명령어 | 설명 |
|--------|------|
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 프로덕션 빌드 |
| `npm run start` | 빌드 결과물로 서버 실행 |
| `npm run lint` | ESLint 실행 |

## 프로젝트 구조

- `/src/api` — 전역 API 클라이언트(Axios 인스턴스 등)
- `/src/components` — 도메인 무관 공통 UI (Button, ProgressBar 등)
- `/src/features` — 도메인별 기능 (onboarding 등): api, components, hooks, types
- `/src/providers` — 전역 Provider (React Query 등)
- `/src/utils` — 공통 유틸
- `/src/app` — Next.js App Router 페이지/레이아웃

상세 아키텍처는 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)를 참고하세요.

## 환경 변수

| 변수 | 설명 |
|------|------|
| `NEXT_PUBLIC_API_BASE_URL` | API 베이스 URL (미설정 시 `/api` 사용) |
