# 진단 도구

## 개요 {#overview}

Kiro의 진단 도구는 설치된 IDE 확장과 통합하여 에이전트가 코드를 이해하고 작업하는 데 도움이 됩니다. 이 통합은 AI 지원 품질을 향상시키는 실시간 오류 감지, 구문 유효성 검사 및 코드 분석을 제공합니다.

## 작동 방식 {#how-it-works}

진단 도구는 설치된 IDE 확장과 통합하여 코드 분석을 제공합니다. 언어 확장이 설치되어 있으면 Kiro는 다음에 액세스할 수 있습니다:

-   **실시간 오류 감지** - 구문 오류, 타입 불일치 및 컴파일 문제
-   **언어별 인사이트** - 언어 의미론, import 및 의존성
-   **코드 품질 분석** - 린트 규칙, 스타일 위반 및 모범 사례
-   **컨텍스트 인식** - 프로젝트 구조, 사용 가능한 API 및 타입 정의

## 시작하기 {#getting-started}

1.  프로그래밍 언어에 대한 **언어 확장 설치**. 권장 확장에 대한 언어별 가이드를 참조하세요:

    -   [Python 가이드](/docs/guides/languages-and-frameworks/python-guide/#extensions)
    -   [TypeScript/JavaScript 가이드](/docs/guides/languages-and-frameworks/typescript-javascript-guide/#suggested-extensions)
    -   [Java 가이드](/docs/guides/languages-and-frameworks/java-guide/#suggested-extensions)
2.  언어 서버를 활성화하려면 대상 언어로 **파일 열기**


도구는 에이전트 실행 중에 자동으로 작동하며 추가 구성이 필요하지 않습니다.

## 문제 해결 {#troubleshooting}

에이전트가 코드 문제를 감지하지 못하는 경우:

-   **확장 상태 확인**: 확장 패널에서 확장이 활성화되어 있는지 확인합니다
-   **출력 패널 검토**: 언어 서버의 오류 메시지를 찾습니다
-   **창 다시 로드**: 언어 서버가 시작되지 않으면 명령 팔레트를 사용하여 다시 로드합니다
-   **확장 업데이트**: 최신 기능을 위해 확장을 최신 상태로 유지합니다

## 다음 단계 {#next-steps}

-   언어별 설정을 위한 [언어 가이드](/docs/guides/languages-and-frameworks) 탐색
-   완전한 개발 워크플로우를 위해 [진단과 dev 서버 결합](/docs/chat/dev-servers/#combining-with-code-diagnostics)에 대해 알아보기
