# VSCode에서 마이그레이션

Visual Studio Code의 오픈 소스 기반 위에 구축된 Kiro는 익숙한 인터페이스를 유지하면서 AI 향상 개발 기능을 제공합니다. 이 공유 아키텍처는 기존 VS Code 구성을 Kiro로 가져올 때 원활한 전환을 보장합니다.

## 프로필 마이그레이션 {#profile-migration}

Kiro의 VS Code 기반은 개발 환경과의 완전한 호환성을 가능하게 합니다. 호환성 문제 없이 개인화된 설정(확장 프로그램, 테마, 구성 및 단축키)을 전송할 수 있습니다.

### 수동 프로필 마이그레이션 {#manual-profile-migration}

머신 간 전송 또는 구성에 대한 세밀한 제어를 위해 VS Code의 기본 프로필 내보내기/가져오기 기능을 활용합니다.

#### VS Code에서 프로필 내보내기 {#exporting-a-profile-from-vs-code}

1.  VS Code에서 **Command Palette**를 실행합니다 (`⌘`/`Ctrl` + `Shift` + `P`).
2.  **Command Palette**에서 "Preferences: Open Profiles (UI)"를 입력하고 선택합니다.
3.  사이드바에서 원하는 프로필을 찾습니다.
4.  3점 메뉴에 액세스하고 **Export**를 선택합니다.
5.  로컬로 저장하거나 GitHub Gist에 게시합니다.

![VS Code profile export interface showing the export options](../assets/images/9816b67e.png)

#### Kiro로 프로필 가져오기 {#importing-a-profile-to-kiro}

1.  Kiro의 **Command Palette**에 액세스합니다 (`⌘`/`Ctrl` + `Shift` + `P`).
2.  **Command Palette**에서 "Preferences: Open Profiles (UI)"를 입력하고 선택합니다.
3.  **New Profile** 옆의 드롭다운을 열고 **Import Profile**을 선택합니다.
4.  GitHub Gist URL을 제공하거나 로컬 내보내기 파일을 찾습니다.
5.  **Import**를 선택하여 구성을 저장하여 확인합니다.
6.  사이드바에서 프로필을 선택하고 체크 표시를 선택하여 프로필을 활성화합니다.

가져온 프로필에는 다음이 포함됩니다:

-   색상 테마 및 UI 기본 설정
-   에디터 및 워크스페이스 설정
-   사용자 정의 키보드 단축키 및 키 바인딩

## 설정 및 인터페이스 {#settings-and-interface}

### 설정 메뉴 {#settings-menus}

Kiro는 AI 기능에 대한 전용 제어를 통해 VS Code의 설정 아키텍처를 확장합니다:

**Kiro 설정**

-   설정 열기: **Command Palette** (`⌘`/`Ctrl` + `Shift` + `P`) → "Preferences: Open Settings (UI)"
-   설정 UI 내의 **Kiro Agent** 섹션으로 이동
-   AI 동작, 에이전트 자동화, 신뢰할 수 있는 명령 및 Kiro 전용 기능 관리

![Kiro Agent settings within the VS Code settings UI](../assets/images/6666b16d.png)

**VS Code 설정**

-   동일한 방법으로 액세스: **Command Palette** (`⌘`/`Ctrl` + `Shift` + `P`) → "Preferences: Open Settings (UI)"
-   표준 VS Code 기본 설정은 Kiro 설정과 함께 완전히 작동합니다

### 버전 업데이트 {#version-updates}

Kiro는 정기적인 리베이스를 통해 VS Code의 개발 주기와 동기화됩니다. 최신 기능과 개선 사항을 통합하면서 AI 향상과 함께 안정성을 보장하기 위해 안정적인 VS Code 릴리스를 전략적으로 선택합니다.

## 확장 프로그램 호환성 {#extension-compatibility}

Kiro는 OpenVSX 확장 레지스트리를 사용하여 오픈 소스 확장과의 호환성을 보장합니다. OpenVSX에서 사용 가능한 확장은 원활하게 마이그레이션되며, 많은 확장이 Kiro의 AI 통합을 통해 향상된 기능을 얻습니다:

-   **언어 확장**: OpenVSX에서 사용 가능한 확장에 대해 전체 기능 보존
-   **테마 확장**: OpenVSX 테마와의 완전한 시각적 호환성
-   **디버깅 확장**: 호환 가능한 확장에 대한 중단 없는 디버깅 워크플로우
-   **Git 확장**: 지능형 커밋 생성 및 자동화된 코드 리뷰로 향상

**정보**

OpenVSX 레지스트리에서 사용 가능한 확장만 가져올 수 있습니다. 일부 VS Code Marketplace 전용 확장은 Kiro에서 사용할 수 없습니다.
