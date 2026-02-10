IDECLIAutonomous

[시작하기](/docs/)

[에디터](/docs/editor/interface/)

[인터페이스](/docs/editor/interface/)

[키보드 단축키](/docs/editor/keyboard-shortcuts/)

[코드베이스 인덱싱](/docs/editor/codebase-indexing/)

[소스 컨트롤](/docs/editor/source-control/)

[멀티 루트 워크스페이스](/docs/editor/multi-root-workspaces/)

[Kiroignore](/docs/editor/kiroignore/)

[확장 레지스트리](/docs/editor/extension-registry/)

[사양(Specs)](/docs/specs/)

[채팅](/docs/chat/)

[파워(Powers)](/docs/powers/)

[훅(Hooks)](/docs/hooks/)

[스티어링(Steering)](/docs/steering/)[에이전트 스킬](/docs/skills/)

[MCP](/docs/mcp/)

[가이드](/docs/guides/)

[개인 결제](/docs/billing/)

[엔터프라이즈 결제](/docs/enterprise/getting-started/)

[문제 해결](/docs/troubleshooting/)

[프라이버시 및 보안](/docs/privacy-and-security/)

1.  [문서](/docs)

3.  [IDE](/docs)

5.  [에디터](/docs/editor/interface)

7.  인터페이스

이 페이지에서

# Kiro 인터페이스

Kiro의 인터페이스는 전체에 통합된 AI 지원과 함께 원활한 코딩 경험을 제공하도록 설계되었습니다.

## 주요 인터페이스 구성 요소[](#main-interface-components)

Kiro의 인터페이스는 다음과 같은 주요 구성 요소로 나뉩니다:

1.  **에디터(Editor)** - 코드를 작성하고 편집하는 중앙 작업 공간입니다.
2.  **채팅 패널(Chat Panel)** - AI와 상호 작용하기 위한 전용 패널로, 질문하고, 코드 수정을 요청하고, AI 응답을 받습니다.
3.  **뷰(Views)** - 사이드바에는 프로젝트 파일 관리, 검색 및 소스 컨트롤을 위한 특수 뷰가 포함되어 있습니다.
4.  **상태 표시줄(Status Bar)** - 현재 파일, Git 상태 및 오류/경고 개수에 대한 정보를 제공합니다.
5.  **명령 팔레트(Command Palette)** - 일반적인 작업을 실행하고 AI 도구에 액세스하기 위한 빠른 액세스 도구입니다.

![The Kiro interface labeled with numbers according to the above list of Kiro interface components.](../assets/images/aab7363f.png)

### 에디터[](#editor)

코드를 작성하고 편집하는 중앙 작업 공간입니다. 기능은 다음과 같습니다:

-   여러 언어에 대한 구문 강조 표시
-   줄 번호 및 오류 표시기
-   더 나은 구성을 위한 코드 접기
-   파일 간 작업을 위한 여러 탭
-   나란히 편집을 위한 분할 뷰 지원

### 채팅 패널[](#chat-panel)

채팅 패널을 사용하여 다음을 수행할 수 있습니다:

-   코드에 대해 질문하기
-   코드 생성 또는 수정 요청
-   디버깅 및 문제 해결에 대한 도움 받기
-   코드 리뷰 및 최적화 제안 요청
-   # 명령으로 컨텍스트 포함 (예: #File, #Folder)
-   보일러플레이트 코드 및 템플릿 생성

**채팅 패널을 IDE 반대편으로 이동하려면**

상단 메뉴 표시줄에서 **View** > **Appearance** > **Move Primary Side Bar Right**를 선택합니다.

### 뷰[](#views)

사이드바에는 여러 특수 뷰가 포함되어 있습니다:

-   **탐색기(Explorer)** - 프로젝트 파일 구조를 탐색하고, Git 상태 표시기를 확인하고, 사양(Spec) 및 MCP 서버에 대한 특수 섹션에 액세스합니다.

-   **검색(Search)** - 전체 프로젝트에서 전역 검색 및 교체 작업을 수행합니다.

-   **소스 컨트롤(Source Control)** - Git 작업을 관리하고, 변경 사항을 확인하고, [AI 생성 커밋 메시지](/docs/editor/source-control)로 커밋을 처리합니다.

-   **실행 및 디버그(Run and Debug)** - 디버깅 세션 중에 변수, 호출 스택을 확인하고 중단점을 관리합니다.

-   **확장(Extensions)** - IDE 확장을 설치하고 관리합니다.

-   **Kiro** - AI 관련 기능을 위한 전용 뷰:

    -   사양(Spec) 개요 및 관리
    -   에이전트 훅(Hook) 관리
    -   에이전트 스티어링(Steering) 구성
    -   MCP(모델 컨텍스트 프로토콜) 서버

### 상태 표시줄[](#status-bar)

인터페이스 하단에 위치한 상태 표시줄은 다음을 제공합니다:

-   현재 파일 정보
-   Git 브랜치 및 동기화 상태
-   오류 및 경고 개수
-   에이전트 상태 표시기

### 명령 팔레트[](#command-palette)

`Cmd+Shift+P`(Mac) 또는 `Ctrl+Shift+P`(Windows/Linux)를 눌러 Kiro의 명령에 빠르게 액세스하여 다음을 수행합니다:

-   일반적인 작업 실행
-   MCP 도구 액세스
-   설정 구성
-   에이전트 훅 실행

## 탐색 팁[](#navigation-tips)

-   더 빠른 탐색을 위해 [키보드 단축키](#keyboard-shortcuts)를 사용합니다
-   기능에 빠르게 액세스하려면 명령 팔레트를 활용합니다
-   자주 사용하는 파일을 고정하여 쉽게 액세스합니다
-   코드를 비교하거나 참조하려면 분할 뷰를 사용합니다
-   개인화된 경험을 위해 작업 공간 설정을 구성합니다

페이지 업데이트: 2025년 11월 16일

[첫 프로젝트](/docs/getting-started/first-project/)

[키보드 단축키](/docs/editor/keyboard-shortcuts/)

이 페이지에서

-   [주요 인터페이스 구성 요소](#main-interface-components)
-   [에디터](#editor)
-   [채팅 패널](#chat-panel)
-   [뷰](#views)
-   [상태 표시줄](#status-bar)
-   [명령 팔레트](#command-palette)
-   [탐색 팁](#navigation-tips)

* * *
