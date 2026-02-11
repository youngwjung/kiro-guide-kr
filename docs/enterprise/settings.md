# 설정

관리자는 [Kiro 프로필](../concepts/#kiro-profile)에서 다음 설정을 제어할 수 있습니다.

| 설정 | 설명 |
| --- | --- |
| **Encryption key** | 기본적으로 Kiro는 AWS 관리형 키를 사용하여 저장 데이터를 암호화합니다. 일부 기능의 경우 AWS 관리형 키 대신 자체 키를 사용할 수 있습니다. 이를 *고객 관리형 키*라고 합니다. 고객 관리형 키를 지정하려면 **Encryption key**를 활성화하고 사용 가능한 UI를 사용하여 새 키 또는 기존 키를 지정합니다. 고객 관리형 키로 암호화할 수 있는 기능의 데이터에 대한 자세한 내용은 [저장 데이터 암호화](../../privacy-and-security/data-protection#encryption-at-rest)를 참조하십시오. |
| **Include suggestions with code references** | Kiro는 부분적으로 오픈 소스 프로젝트에서 학습합니다. 때때로 Kiro는 공개적으로 사용 가능한 코드와 유사한 코드를 제안합니다. **Include suggestions with code references**를 활성화하면 Kiro는 제안을 생성하는 데 사용된 소스에 대한 정보를 포함합니다. |
| **Kiro usage dashboard** | **Kiro usage dashboard**를 활성화하여 Kiro 콘솔의 메인 페이지에 대시보드를 표시합니다. 대시보드에 대한 자세한 내용은 [대시보드에서 Kiro 사용량 보기](../monitor-and-track/dashboard)를 참조하십시오. |
| **Kiro user activity report** | **Kiro user activity report**를 활성화하여 Kiro가 조직의 개별 Kiro 구독자의 사용자 활동 텔레메트리를 수집하고 해당 정보를 보고서에 표시하도록 허용합니다. 자세한 내용은 [사용자별 활동 보기](../monitor-and-track/user-activity)를 참조하십시오. |
| **Prompt logging** | **Logging**을 활성화하여 Kiro가 사용자가 Kiro IDE에서 수행하는 모든 인라인 제안 및 채팅 대화를 기록하도록 허용합니다. 자세한 내용은 [사용자 프롬프트 로깅](../monitor-and-track/prompt-logging)을 참조하십시오. |
| **Member account subscriptions** | [AWS Organizations](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_introduction.html)에서 관리하는 조직 내의 관리 계정 관리자인 경우 Kiro를 구성하여 관리 계정에 로그인한 상태에서 Amazon Q 콘솔(*Kiro 콘솔이 아님*)의 **Subscriptions** 페이지에 *관리* 및 *멤버* 계정의 Kiro 구독을 단일 통합 목록으로 표시할 수 있습니다. 이 조직 전체 가시성은 구독을 추적하기 위해 여러 계정에 로그인할 필요를 없앱니다. 모든 Kiro 구독이 Amazon Q 콘솔에 표시되도록 하려면 **Member account subscriptions** 설정을 활성화합니다. 이 설정은 관리 계정 관리자로 AWS 콘솔에 로그인한 경우에만 표시됩니다. |
| **Model Context Protocol (MCP)** | **Model Context Protocol (MCP)** 설정을 활성화하여 Kiro 구독자가 MCP 서버를 사용할 수 있도록 합니다. |
| **Web Tools** | **Web Tools**를 활성화하여 Kiro 구독자가 웹 검색 및 URL에서 콘텐츠 가져오기를 위한 `web_search` 및 `web_fetch` 도구를 사용할 수 있도록 합니다. 비활성화하면 이러한 도구는 사용자에게 숨겨지고 `/tools`에 알림이 표시됩니다. |
| **Overages** | **Overages**를 활성화하여 Kiro 구독자가 플랜 한도를 초과할 때 계속 작업할 수 있도록 합니다. 자세한 내용은 [Kiro 사용자에 대한 초과 사용 활성화](../subscription-management#enabling-overages-for-kiro-users)를 참조하십시오. |

## 웹 도구 {#web-tools}

**Web Tools** 설정은 사용자가 웹 검색 및 URL에서 콘텐츠 가져오기를 위한 `web_search` 및 `web_fetch` 도구를 사용할 수 있는지 여부를 제어합니다.

계정 또는 조직의 모든 Kiro 사용자에 대해 웹 가져오기 및 웹 검색 도구를 모두 비활성화하려면:

1.  Kiro 콘솔을 엽니다
2.  **Settings**를 선택합니다
3.  **Shared settings**에서 **Web search and web fetch tools**를 **Off**로 토글합니다

웹 도구가 비활성화되면 사용자는 `/tools`에서 관리자가 웹 액세스를 비활성화했음을 나타내는 알림을 볼 수 있습니다.
