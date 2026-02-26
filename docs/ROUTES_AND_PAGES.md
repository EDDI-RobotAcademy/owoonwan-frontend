# 라우트·페이지 명세서

Figma 파일: [OOW](https://www.figma.com/design/eIbRW94GUEnc9KckMccVPu/OOW)  
디자인 반영 시 해당 노드를 Figma 데스크톱에서 선택한 뒤 MCP로 `get_design_context` 호출하여 픽셀 매칭 가능.

**화면 설계 전략(태블릿 최적화):** [DESIGN_STRATEGY.md](./DESIGN_STRATEGY.md) — `owoonwan_doc (1).html` 기반 디자인 토큰·태블릿 뷰포트(768px~1024px) 전략.

---

## 구현 상태

| 경로 | 구현 | 비고 |
|------|------|------|
| `/` | ✅ | HomeView (Figma 28-2) — 사이드바+3열(인사·컨디션·루틴·숏컷 \| 주간 스트릭·이번 주 통계) |
| `/onboarding/goal` | ✅ | OnboardingGoalSettingView |
| `/workout` | ✅ | WorkoutView (Figma 28-1056) — 운동 진행 중, 세트/횟수/무게, 세트 완료, 루틴 진행률 |
| `/report` | ✅ | ReportView (Figma 28-552) — 주간/월간, KPI 카드, 주간 볼륨, 3대 운동 향상, 마일스톤, 동기 메시지 |
| `/profile` | ✅ | ProfileView (Figma 28-704) — 프로필·활동 요약·나의 목표·컨디션 기록·설정 목록·로그아웃 |
| `/consultation` | ✅ | ConsultationView (Figma 28-930) — 실시간 상담 헤더, 현재 운동 박스, 채팅 목록, 입력창 |

모든 페이지는 공통 `AppLayout`(좌측 사이드바: 로고·유저·스트릭·홈/루틴/리포트/상담/마이페이지·로그아웃) + 메인 영역으로 구성됨.

---

## 라우트 목록

| 경로 | 설명 | Figma node-id | feature |
|------|------|----------------|---------|
| `/` | 홈 | 28-2 | home |
| `/onboarding/goal` | 온보딩 · 목표 선택 | (기존) | onboarding |
| `/workout` | 루틴 / 운동 실행 | 28-1056 | workout |
| `/report` | 리포트 / 진행 현황 | 28-552 | report |
| `/profile` | 마이페이지 / 프로필 | 28-704 | profile |
| `/consultation` | 상담 / 채팅 | 28-930 | consultation |

---

## 페이지별 상세

### 1. 홈 `/`

- **Figma**: node-id=`28-2`
- **역할**: 진입 화면, 인사·스트릭·오늘 루틴 CTA
- **구성**: `features/home` → `HomeView`, `HomeHeader`, `StreakCard`, `PrimaryCtaCard`

---

### 2. 온보딩 · 목표 선택 `/onboarding/goal`

- **Figma**: (온보딩 목표 설정 스크린)
- **역할**: 운동 목표 선택 후 다음 스텝으로 진행
- **구성**: `features/onboarding` → `OnboardingGoalSettingView`, `GoalCard`

---

### 3. 루틴 / 운동 실행 `/workout`

- **Figma**: node-id=`28-1056`
- **역할**: 오늘 루틴 보기 및 운동 실행
- **구성**: `features/workout` → `WorkoutView` (추가 구현)
- **구현**: `WorkoutView` (헤더 + 백 링크 + 플레이스홀더). Figma 28-1056 반영 시 세부 UI(세트/반복, 타이머 등) 추가.

---

### 4. 리포트 `/report`

- **Figma**: node-id=`28-552`
- **역할**: 진행 현황, 주간/월간 요약
- **구성**: `features/report` → `ReportView` (추가 구현)
- **구현**: `ReportView` (헤더 + 백 링크 + 플레이스홀더). Figma 28-552 반영 시 차트·기간 필터 등 추가.

---

### 5. 마이페이지 `/profile`

- **Figma**: node-id=`28-704`
- **역할**: 프로필, 설정, 로그아웃 등
- **구성**: `features/profile` → `ProfileView` (추가 구현)
- **구현**: `ProfileView` (헤더 + 백 링크 + 플레이스홀더). Figma 28-704 반영 시 아바타·닉네임·설정·로그아웃 등 추가.

---

### 6. 상담 `/consultation`

- **Figma**: node-id=`28-930`
- **역할**: 상담/채팅 화면
- **구성**: `features/consultation` → `ConsultationView` (추가 구현)
- **구현**: `ConsultationView` (헤더 + 백 링크 + 플레이스홀더). Figma 28-930 반영 시 메시지 목록·입력 영역 등 추가.

---

## 라우트 추가·변경 시

1. 이 문서의 **라우트 목록**과 **페이지별 상세** 수정
2. `src/features/{domain}` 에 feature 추가 (api, components, hooks, types)
3. `src/app/{path}/page.tsx` 에 진입점 추가 (최소 로직, feature 조립만)
4. 필요 시 `docs/ARCHITECTURE.md` 트리에 새 feature 반영
