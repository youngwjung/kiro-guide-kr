# Model Context Protocol (MCP)

Model Context Protocol(MCP)은 추가 도구와 컨텍스트를 제공하는 전문화된 서버에 연결하여 Kiro의 기능을 확장합니다. 이 가이드는 Kiro와 함께 MCP 서버를 설정, 구성 및 사용하는 방법을 안내합니다.

## MCP란? {#what-is-mcp}

MCP는 Kiro가 외부 서버와 통신하여 전문화된 도구와 정보에 액세스할 수 있도록 하는 프로토콜입니다. 예를 들어, AWS Documentation MCP 서버는 Kiro 내에서 직접 AWS 문서를 검색하고 읽고 권장 사항을 얻을 수 있는 도구를 제공합니다.

MCP를 사용하면 다음을 수행할 수 있습니다:

-   전문화된 지식 베이스 및 문서에 액세스
-   외부 서비스 및 API와 통합
-   도메인별 도구로 Kiro의 기능 확장
-   특정 워크플로우를 위한 사용자 정의 도구 생성

## MCP 설정 {#setting-up-mcp}

### 사전 요구 사항 {#prerequisites}

MCP를 사용하기 전에 다음을 확인하세요:

1.  최신 버전의 Kiro 설치
2.  사용하려는 MCP 서버에 대한 특정 사전 요구 사항 (각 서버의 문서에 나열됨)

## MCP 서버 관리 {#managing-mcp-servers}

### MCP 지원 활성화 {#enabling-mcp-support}

구성 파일을 만든 후:

1.  `Cmd + ,` (Mac) 또는 `Ctrl + ,` (Windows/Linux)로 설정 열기
2.  "MCP" 검색
3.  MCP 지원 설정 활성화

### MCP 서버 탭 사용 {#using-the-mcp-servers-tab}

Kiro 패널에는 다음을 표시하는 MCP 서버 탭이 포함되어 있습니다:

-   구성된 모든 MCP 서버
-   연결 상태 표시기
-   서버 도구에 대한 빠른 액세스

이 기능을 사용하려면:

1.  활동 표시줄에서 Kiro 아이콘 선택
2.  MCP 서버 탭으로 이동
3.  도구 이름을 클릭하여 채팅에 자리 표시자 프롬프트 삽입

## 문제 해결 {#troubleshooting}

MCP 서버에 문제가 발생하는 경우:

### MCP 로그 확인 {#checking-mcp-logs}

1.  Kiro 패널 열기
2.  Output 탭 선택
3.  드롭다운에서 "Kiro - MCP Logs" 선택

### 일반적인 문제 및 해결 방법 {#common-issues-and-solutions}

| 문제 | 해결 방법 |
| --- | --- |
| 연결 실패 | 사전 요구 사항이 올바르게 설치되었는지 확인 |
| 권한 오류 | 토큰 및 API 키가 유효한지 확인 |
| 도구가 응답하지 않음 | 특정 오류 메시지에 대한 MCP 로그 검토 |
| 구성이 로드되지 않음 | JSON 구문을 검증하고 구성 파일 저장 |

## 추가 리소스 {#additional-resources}

-   [공식 MCP 문서](https://modelcontextprotocol.io/introduction)

## 다음 단계 {#next-steps}

MCP 서버를 만들었으므로 여기에서 MCP 서버에 대해 자세히 알아볼 수 있습니다:

-   **[MCP 구성](/docs/mcp/configuration/)** - Model Context Protocol(MCP) 서버 구성에 대해 알아보기
-   **[MCP 서버 관리](/docs/mcp/servers/)** - 예시와 함께 일반적인 MCP 서버 사용 방법 알아보기
-   **[MCP 도구 사용](/docs/mcp/usage/)** - Kiro와 함께 MCP 도구를 효과적으로 사용하는 방법 알아보기
-   **[모범 사례](/docs/mcp/security/)** - 효과적인 MCP 사용을 위한 모범 사례
