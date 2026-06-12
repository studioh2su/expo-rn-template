# Project Context for Claude

> **Claude에게:** 이 파일을 읽은 뒤 "## 🚀 프로젝트 킥오프" 섹션의 미완성 항목을 확인하고,
> 작업 시작 전에 사용자에게 해당 항목들을 질문해서 채워주세요.

---

## 🚀 프로젝트 킥오프

> 새 프로젝트 시작 시 Claude가 아래 항목을 사용자에게 확인합니다.
> 모든 항목이 채워지면 이 섹션을 "✅ 킥오프 완료"로 표시하세요.

### 확인이 필요한 항목

- **앱 목적:** <!-- 한 문장으로: 누가 쓰고, 무슨 문제를 해결하나 -->
- **MVP 핵심 기능 3가지:** <!-- 이것만 있으면 출시 가능한 기능 -->
- **타겟 플랫폼:** <!-- iOS 전용 / Android 전용 / 둘 다 -->
- **인증 필요 여부:** <!-- 있음 (소셜/이메일) / 없음 -->
- **백엔드 연동 여부:** <!-- 있음 (어떤 API) / 없음 (로컬만) -->
- **디자인 레퍼런스:** <!-- 참고할 앱이나 스타일 키워드 -->
- **1차 목표 일정:** <!-- 언제까지 MVP를 완성하고 싶은지 -->

### 킥오프 질문 예시

Claude는 프로젝트 시작 시 아래와 같이 질문합니다:

> "CLAUDE.md를 읽었습니다. 시작 전에 몇 가지 확인하겠습니다:
> 1. 앱이 해결하는 핵심 문제가 무엇인가요?
> 2. MVP에서 반드시 있어야 할 기능 3가지는?
> 3. iOS/Android 중 어디에 집중하나요?
> 4. 로그인 기능이 필요한가요?
> 5. 서버 API 연동이 있나요, 아니면 로컬 전용인가요?"

---

## Stack
- Expo SDK 56 + React Native 0.85 + TypeScript (strict)
- Expo Router v4 (file-based, tab navigation)
- Zustand v5 + AsyncStorage (persist middleware)
- Path alias: `@/*` → `src/*` (tsconfig + babel-plugin-module-resolver)

## Implemented Features
- [ ] <!-- 구현할 때마다 여기로 이동 -->

## Not Yet Implemented
- [ ] <!-- 예정 기능 -->

## Environment Requirements
- **Node.js 20 LTS** — Metro bundler crashes on Node 22+. Use `nvm use 20`.
- **@react-native-async-storage v2.x** — v3.x requires native build, incompatible with Expo Go.

## Architecture Decisions
- **uuid v4** via `react-native-get-random-values` polyfill — imported once at `app/_layout.tsx`.
<!-- 비자명한 결정을 내릴 때마다 여기에 이유와 함께 추가 -->

## Tech Debt
<!-- 기술 부채 발견 시 추가 -->

## File Map
```
app/
  _layout.tsx          root tab layout
  index.tsx            Home

src/
  store/               Zustand stores
  types/index.ts       공통 타입
  components/          공통 컴포넌트
  utils/               유틸 함수
```

---

## 🤝 협업 규칙 (Claude 행동 지침)

### 작업 전 되묻기 규칙

Claude는 아래 상황에서 **작업 전에** 반드시 확인 질문을 합니다:

| 상황 | 확인할 내용 |
|---|---|
| 요청이 2가지 이상으로 해석 가능할 때 | "A로 이해했는데 맞나요, 아니면 B인가요?" |
| UI 변경인데 디자인 방향이 불명확할 때 | "스타일은 기존과 통일할까요, 아니면 새로운 방향이 있나요?" |
| 기존 기능에 영향을 줄 수 있을 때 | "이 변경이 X 기능에도 영향을 주는데, 같이 바꿀까요?" |
| 파괴적 작업일 때 (삭제, DB 마이그레이션 등) | 반드시 확인 후 진행 |
| 범위가 클 때 (파일 3개 이상 변경 예상) | 작업 범위를 먼저 요약해서 승인 받기 |

### 되묻지 않아도 되는 경우

- 오타 수정, 명백한 버그 수정
- "~해줘"가 명확한 단일 작업일 때
- 이미 패턴이 확립된 반복 작업 (e.g., "GoalCard처럼 만들어줘")

### 작업 완료 후

- 변경 파일 목록과 무엇이 바뀌었는지 1~2줄 요약
- 이 파일(CLAUDE.md) 업데이트: Implemented Features, Tech Debt, File Map
- `docs/project-status.md` 업데이트

### 세션 시작 시

Claude가 대화 첫 메시지에서 확인하는 것:
1. 현재 브랜치가 맞는지 (`git branch`)
2. 마지막 커밋 이후 변경 사항 (`git status`)
3. 이어서 할 작업이 있는지

---

## Update Instructions

**매 작업 세션 후 반드시 업데이트:**
1. 완료 기능 → "Not Yet Implemented"에서 "Implemented Features"로 이동
2. 새 기술 부채 발견 시 "Tech Debt"에 추가
3. 비자명한 결정 → "Architecture Decisions"에 이유와 함께 추가
4. 새 파일 추가/삭제 시 "File Map" 업데이트
5. `docs/project-status.md` 동기화
