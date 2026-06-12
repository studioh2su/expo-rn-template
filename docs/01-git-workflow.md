# Git Workflow

Tvora 팀이 사용하는 브랜치 전략, 커밋 규칙, PR 프로세스를 설명합니다.

---

## 브랜치 전략

```
main
 └── develop
       ├── feature/timer-notification
       ├── feature/data-export
       └── fix/goal-delete-crash
```

### 왜 이렇게 나누나요?

`main`에 바로 push하면 검토되지 않은 코드가 실제 사용자에게 그대로 나갑니다.
`develop`을 버퍼로 두면 여러 기능을 동시에 개발하다가 준비된 것만 `main`으로 올릴 수 있습니다.

| 브랜치 | 역할 | 직접 push |
|---|---|---|
| `main` | 배포 가능한 안정 버전 | ❌ PR만 |
| `develop` | 통합 개발 브랜치 | ❌ PR만 |
| `feature/*` | 기능 단위 작업 | ✅ |
| `fix/*` | 버그 수정 | ✅ |
| `chore/*` | 설정, 문서, 의존성 | ✅ |

### 브랜치 만들기

```bash
# develop에서 시작
git switch develop
git pull origin develop
git switch -c feature/timer-notification
```

> **팁:** 브랜치 이름은 `feature/무엇을-하는지` 형태로 씁니다.
> 영어, 소문자, 하이픈(-)만 사용합니다. (`feature/타이머알림` ❌)

---

## Conventional Commits

커밋 메시지를 일정한 형식으로 쓰면, 나중에 변경 이력을 보기 훨씬 쉬워집니다.

### 형식

```
<type>: <무엇을 했는지 간단히>

[선택] 왜 이렇게 했는지, 어떤 문제를 해결했는지
```

### type 종류

| type | 언제 쓰나요 | 예시 |
|---|---|---|
| `feat` | 새 기능 추가 | `feat: 타이머 백그라운드 실행 추가` |
| `fix` | 버그 수정 | `fix: 목표 삭제 시 앱 크래시 수정` |
| `docs` | 문서만 변경 | `docs: git workflow 가이드 추가` |
| `style` | 코드 포맷, 세미콜론 등 (기능 변경 없음) | `style: 들여쓰기 정리` |
| `refactor` | 기능 변경 없이 코드 구조 개선 | `refactor: timerStore 액션 분리` |
| `chore` | 빌드 설정, 패키지 업데이트 | `chore: expo-dev-client 설치` |
| `test` | 테스트 추가/수정 | `test: GoalCard 렌더링 테스트 추가` |

### 좋은 커밋 vs 나쁜 커밋

```bash
# ❌ 나쁜 예 — 무엇을 했는지 알 수 없음
git commit -m "수정"
git commit -m "작업"
git commit -m "update"

# ✅ 좋은 예
git commit -m "feat: Quick Add 시 iOS 토스트 피드백 추가"
git commit -m "fix: 타이머 백그라운드 복귀 후 시간 멈춤 현상 수정"
git commit -m "docs: README에 Node 버전 요구사항 추가"
```

> **왜 중요한가요?** 3개월 후 "이 커밋이 왜 있지?"를 보게 됩니다.
> 미래의 자신(과 팀원)에게 쓰는 편지라고 생각하세요.

---

## PR 프로세스

### 1. 작업 완료 후 push

```bash
git add .
git commit -m "feat: 타이머 알림 구현"
git push origin feature/timer-notification
```

### 2. PR 생성

GitHub에서 `feature/timer-notification` → `develop` 방향으로 PR을 엽니다.

- 제목: 커밋 메시지와 동일한 형식 (`feat: ...`)
- 본문: PR 템플릿 체크리스트 작성 (`.github/PULL_REQUEST_TEMPLATE.md` 자동 적용)

### 3. 코드 리뷰

- 리뷰어 최소 1명의 Approve가 있어야 merge 가능
- 리뷰 댓글에는 되도록 답변 또는 Resolve 처리
- 대규모 변경은 리뷰 전에 팀원에게 미리 공유하면 좋습니다

### 4. Merge

- Squash merge 권장 (feature 브랜치의 작은 커밋들이 하나로 정리됨)
- Merge 후 feature 브랜치는 삭제

```
feature/* → develop   (Squash merge)
develop   → main      (Merge commit, 릴리즈 시에만)
```

### 5. main 배포

`develop`이 안정적으로 검증되면 `develop → main` PR을 올립니다.
이 PR은 팀 전체가 리뷰합니다.

---

## 로컬 개발 시작하기

```bash
# 저장소 클론
git clone https://github.com/your-org/tvora.git
cd tvora

# Node 버전 맞추기 (중요: Node 22+에서는 Metro 빌드 실패)
nvm use 20

# 의존성 설치
npm install

# 개발 서버 시작
npx expo start
```

> **Node 버전이 왜 중요한가요?**
> Expo Metro 번들러는 Node 22 이상에서 충돌이 발생합니다.
> 프로젝트 루트의 `.nvmrc`에 `20`이 명시되어 있으므로 `nvm use`만 실행하면 됩니다.
