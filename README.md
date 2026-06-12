# expo-rn-template

Expo + React Native 프로젝트를 빠르게 시작하기 위한 템플릿입니다.

## 포함된 것

- **Expo SDK 56** + React Native 0.85 + TypeScript (strict)
- **Expo Router v4** — 파일 기반 탭 네비게이션
- **Zustand v5** + AsyncStorage persist middleware
- **EAS Build** 설정 (개발/프리뷰/프로덕션)
- **react-native-toast-message** — 크로스플랫폼 토스트
- **@expo/vector-icons** Ionicons
- **Path alias** `@/*` → `src/*`
- 팀 협업 문서 (`docs/`) 및 GitHub 템플릿 (`.github/`)

## 시작하기

### 1. 이 템플릿으로 새 리포 생성

GitHub 페이지 상단 **"Use this template"** → **"Create a new repository"**

### 2. 로컬 설정

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_PROJECT.git
cd YOUR_PROJECT

nvm use 20        # Node 20 LTS 필수 (Node 22+ Metro 빌드 실패)
npm install
```

### 3. 프로젝트 정보 변경

`app.json`에서 아래 값을 교체합니다:

```json
{
  "expo": {
    "name": "YOUR_APP_NAME",
    "slug": "YOUR_SLUG",
    "owner": "YOUR_EXPO_USERNAME",
    "ios": {
      "bundleIdentifier": "com.yourname.yourapp"
    }
  }
}
```

### 4. EAS 프로젝트 연결

```bash
eas project:init
```

### 5. 개발 서버 시작

```bash
npx expo start
```

## 브랜치 전략 & 커밋 규칙

[docs/01-git-workflow.md](./docs/01-git-workflow.md) 참고

## 환경 요구사항

| 항목 | 버전 | 이유 |
|---|---|---|
| Node.js | 20 LTS | Metro 번들러 호환 (Node 22+ 충돌) |
| @react-native-async-storage | 2.x | v3.x는 native build 필요, Expo Go 불가 |
| Expo Go | 최신 | SDK 56 호환 |
