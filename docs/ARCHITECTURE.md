# 프로젝트 폴더 구조 (Next.js · PC 웹 최적화)

아키텍처 가이드라인: 기능(Feature/Domain) 단위 응집, API/Provider/UI/비즈니스 로직 분리.

```
/src
├── /api                      # (Global) Axios 인스턴스 및 인터셉터
│   └── client.ts
│
├── /components               # (Global) 도메인 무관 공통 UI (Atomic)
│   ├── Button/
│   │   ├── Button.tsx
│   │   └── index.ts
│   └── ProgressBar/
│       ├── ProgressBar.tsx
│       └── index.ts
│
├── /hooks                    # (Global) 전역 커스텀 훅
│   └── (reserved)
│
├── /providers                # (Global) 전역 상태/Context (React Query, Theme, Auth)
│   └── QueryProvider.tsx
│
├── /utils                    # (Global) 공통 헬퍼
│   └── cn.ts
│
├── /features                 # 도메인별 기능 격리
│   ├── /onboarding
│   │   ├── /api
│   │   ├── /components
│   │   ├── /hooks
│   │   └── /types
│   ├── /home
│   │   ├── /components
│   │   ├── /hooks
│   │   └── /types
│   ├── /workout
│   │   ├── /components
│   │   └── /types
│   ├── /report
│   │   ├── /components
│   │   └── /types
│   ├── /profile
│   │   ├── /components
│   │   └── /types
│   └── /consultation
│       ├── /components
│       └── /types
│
├── /styles
│   └── theme.css
│
└── /app                      # Next.js App Router 진입점 (최소 로직, features 조립)
    ├── layout.tsx
    ├── page.tsx
    ├── onboarding/goal/page.tsx
    ├── workout/page.tsx
    ├── report/page.tsx
    ├── profile/page.tsx
    └── consultation/page.tsx
```

## 정책 요약

- **API**: 컴포넌트에서 `axios.get` 직접 호출 금지 → `features/{domain}/api` 서비스 함수만 사용.
- **Component**: Shared(`/components`)는 비즈니스 로직 없이 props만 렌더링. Feature(`/features/*/components`)는 도메인 훅 사용 가능.
- **Provider**: 전역 설정은 `/providers`, 도메인 한정 상태는 `features/{domain}/context` 권장.
