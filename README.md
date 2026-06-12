# expo-rn-template

Expo + React Native 프로젝트를 빠르게 시작하기 위한 템플릿입니다.

---

## 포함된 것

- **Expo SDK 56** + React Native 0.85 + TypeScript (strict)
- **Expo Router v4** — 파일 기반 탭 네비게이션
- **Zustand v5** + AsyncStorage persist middleware
- **EAS Build** 설정 (개발/프리뷰/프로덕션)
- **react-native-toast-message** — 크로스플랫폼 토스트
- **@expo/vector-icons** Ionicons
- **Path alias** `@/*` → `src/*`
- 팀 협업 문서 (`docs/`) 및 GitHub 템플릿 (`.github/`)
- **Claude Code 협업 패턴** (`CLAUDE.md`, `docs/02-claude-workflow.md`)

---

## 🚀 새 프로젝트 시작 순서

### Step 1 — 리포 생성

GitHub 페이지 상단 **"Use this template"** → **"Create a new repository"**

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_PROJECT.git
cd YOUR_PROJECT
nvm use 20
npm install
```

### Step 2 — 앱 정보 교체

`app.json` 에서 아래 4곳을 교체합니다:

```json
{
  "expo": {
    "name": "YOUR_APP_NAME",
    "slug": "your-app-slug",
    "owner": "YOUR_EXPO_USERNAME",
    "ios": {
      "bundleIdentifier": "com.yourname.yourapp"
    }
  }
}
```

### Step 3 — EAS 연결

```bash
eas login          # Expo 계정 로그인
eas project:init   # 프로젝트 등록 (app.json에 projectId 자동 추가)
```

### Step 4 — Claude Code로 킥오프

Claude Code를 열고 아래 한 줄을 입력합니다:

```
CLAUDE.md 읽고 킥오프 질문해줘
```

Claude가 아래 항목을 질문합니다:
1. 앱이 해결하는 핵심 문제
2. MVP 필수 기능 3가지
3. iOS / Android / 둘 다
4. 로그인 필요 여부
5. 백엔드 API 연동 여부

답변하면 Claude가 CLAUDE.md를 채우고 첫 커밋을 만듭니다.

### Step 5 — 개발 시작

```bash
npx expo start
# i → iOS 시뮬레이터
# a → Android 에뮬레이터
```

실기기 사용 시 (iOS 17+):
```bash
npx expo run:ios --device   # 첫 빌드 (Xcode 필요, 7일마다 재실행)
npx expo start              # 이후 개발 서버만 시작
```

---

## 📋 Claude Code 작업 명령 모음

자주 쓰는 명령은 [`docs/02-claude-workflow.md`](./docs/02-claude-workflow.md)에 전체 목록이 있습니다.

| 상황 | Claude에게 할 말 |
|---|---|
| 프로젝트 시작 | `"CLAUDE.md 읽고 킥오프 질문해줘"` |
| 세션 시작 | `"오늘 [기능명] 작업하자. 현재 상태 확인해줘"` |
| 작업 마무리 | `"오늘 작업 커밋하고 CLAUDE.md 업데이트해줘"` |
| 현황 파악 | `"뭐가 됐고 뭐가 남았는지 요약해줘"` |
| 코드 리뷰 | `"방금 만든 [파일명] 문제 없는지 검토해줘"` |
| PR 준비 | `"커밋하고 PR 설명 초안 만들어줘"` |

---

## 브랜치 전략 & 커밋 규칙

[docs/01-git-workflow.md](./docs/01-git-workflow.md) 참고

## Claude 협업 패턴

[docs/02-claude-workflow.md](./docs/02-claude-workflow.md) 참고

---

## 환경 요구사항

| 항목 | 버전 | 이유 |
|---|---|---|
| Node.js | 20 LTS | Metro 번들러 호환 (Node 22+ 충돌) |
| @react-native-async-storage | 2.x | v3.x는 native build 필요, Expo Go 불가 |
| Expo Go | 최신 | SDK 56 호환 |
