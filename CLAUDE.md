# Project Context for Claude

## Stack
- Expo SDK 56 + React Native 0.85 + TypeScript (strict)
- Expo Router v4 (file-based, tab navigation)
- Zustand v5 + AsyncStorage (persist middleware)
- Path alias: `@/*` → `src/*` (tsconfig + babel-plugin-module-resolver)

## Implemented Features
- [ ] (기능을 구현할 때마다 여기에 추가하세요)

## Not Yet Implemented
- [ ] (예정된 기능을 여기에 추가하세요)

## Environment Requirements
- **Node.js 20 LTS** — Metro bundler crashes on Node 22+. Use `nvm use 20`. Enforced via `.nvmrc`.
- **@react-native-async-storage v2.x** — v3.x requires native build, incompatible with Expo Go. Stay on v2.2.0.

## Architecture Decisions
- **uuid v4** via `react-native-get-random-values` polyfill — imported once at the top of `app/_layout.tsx`.
- **No authentication** — (범위에 포함되면 수정하세요)

## Tech Debt
- (기술 부채를 발견하면 여기에 추가하세요)

## File Map
```
app/
  _layout.tsx          root tab layout
  index.tsx            Home

src/
  store/
    exampleStore.ts    예시 store (복사해서 사용)
  types/index.ts       공통 타입
  components/          공통 컴포넌트
  utils/               유틸 함수
```

## Update Instructions
**After every work session, update this file:**
1. Move completed items from "Not Yet Implemented" → "Implemented Features"
2. Add new entries to "Tech Debt" if spotted
3. Add new entries to "Architecture Decisions" if a non-obvious choice was made
4. Update "File Map" if new files were added or removed
