# 슬래시 명령어

슬래시 명령어를 사용하면 채팅에서 직접 [훅(hook)](/docs/hooks)을 실행하고 [스티어링 파일](/docs/steering)을 요청 시 가져올 수 있습니다. 채팅 입력에 `/`를 입력하여 사용 가능한 명령을 확인하고 즉시 실행할 수 있습니다.

## 명령 유형 {#command-types}

### 훅(Hooks) {#hooks}

수동 트리거가 있는 [훅](/docs/hooks)은 슬래시 명령 메뉴에 나타납니다. 훅을 선택하면 Kiro가 현재 세션에서 즉시 실행합니다. 다음은 생성할 수 있는 훅의 몇 가지 예입니다:

| 명령 | 설명 |
| --- | --- |
| `/sync-source-to-docs` | 소스 파일 변경 사항을 문서와 동기화 |
| `/run-tests` | 구성된 테스트 스위트 실행 |
| `/generate-changelog` | 최근 커밋에서 변경 로그 생성 |

### 스티어링 파일 {#steering-files}

[수동 포함](/docs/steering#manual-inclusion)으로 구성된 [스티어링 파일](/docs/steering)은 슬래시 명령으로 나타납니다. 모든 대화에 자동으로 포함되는 상시 스티어링과 달리, 수동 스티어링 파일을 사용하면 필요할 때만 특정 지침을 가져올 수 있습니다. 선택하면 파일의 내용이 현재 대화 컨텍스트에 추가됩니다. 다음은 몇 가지 예입니다:

| 명령 | 설명 |
| --- | --- |
| `/accessibility` | UI 컴포넌트를 위한 접근성 가이드라인 |
| `/code-review` | 코드 리뷰 체크리스트 및 피드백 원칙 |
| `/performance` | React 및 Next.js 성능 최적화 팁 |
| `/refactor` | 리팩토링 규칙 및 일반적인 패턴 |
| `/testing` | 테스트 표준 및 Jest/RTL 규칙 |

## 작동 방식 {#how-it-works}

### 훅 추가하기 {#adding-hooks}

훅을 슬래시 명령으로 추가하려면 트리거 유형을 **Manual**로 설정합니다. 자세한 내용은 [훅 유형](/docs/hooks/types)을 참조하세요.

### 스티어링 파일 추가하기 {#adding-steering-files}

스티어링 파일을 슬래시 명령으로 추가하려면 프론트매터에서 `inclusion: manual`을 설정합니다. 구성 옵션은 [스티어링](/docs/steering#manual-inclusion)을 참조하세요.

### 슬래시 명령 사용하기 {#using-slash-commands}

1.  채팅 입력 필드에 `/`를 입력합니다
2.  사용 가능한 명령을 탐색하거나 검색합니다
3.  명령을 선택하고 Enter를 누릅니다

## 모범 사례 {#best-practices}

-   **설명적인 이름 사용** — `/run-e2e-tests` 또는 `/accessibility`와 같은 명확한 이름은 명령을 쉽게 찾을 수 있게 합니다
-   **컨텍스트 전환** — 다양한 워크플로우(프론트엔드, 백엔드, 테스팅)를 위한 [스티어링 파일](/docs/steering)을 생성하고 필요에 따라 전환합니다
-   **`#` 제공자와 결합** — 슬래시 명령은 최대 제어를 위해 [컨텍스트 제공자](/docs/chat#context-management)와 함께 작동합니다
