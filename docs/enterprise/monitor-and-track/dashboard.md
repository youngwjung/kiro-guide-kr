# 대시보드에서 Kiro 사용량 보기

Kiro 관리자만 사용할 수 있는 Kiro 대시보드는 구독자가 Kiro IDE 및 Kiro CLI를 사용하는 방법에 대한 유용한 데이터를 요약합니다.

Kiro는 대부분 시간 단위로 새 메트릭을 생성하고 표시합니다. 시간 단위로 업데이트되지 않는 유일한 섹션은 협정 세계시(UTC) 시계에 따라 매일 업데이트되는 **Active users** 위젯입니다.

## 대시보드 보기 {#view-the-dashboard}

1.  AWS Management Console에 로그인합니다.
2.  Kiro 콘솔로 전환합니다.
3.  탐색 창에서 **Dashboard**를 선택합니다.
4.  (선택 사항) 날짜 범위 또는 프로그래밍 언어별로 정보를 필터링합니다.

**정보**

-   탐색 창에서 **Dashboard** 링크를 사용할 수 없는 경우 [대시보드 문제 해결](#troubleshoot-the-dashboard)을 참조하십시오.
-   Kiro 사용량을 사용자별 세부 정보와 함께 일일 보고서로 보내려면 [Kiro에서 사용자별 활동 보기](../user-activity)를 참조하십시오.
-   특정 메트릭에 대한 정보는 [대시보드 메트릭](#dashboard-metrics)을 참조하거나 대시보드 페이지 오른쪽 상단의 도움말 링크를 선택하십시오.

## 대시보드 비활성화 {#disable-the-dashboard}

데이터 프라이버시, 페이지 로드 시간 또는 기타 잠재적 문제에 대한 우려가 있는 경우 Kiro 대시보드를 비활성화할 수 있습니다. 대시보드를 비활성화하면 대시보드 페이지(및 해당 링크)가 Kiro 콘솔에서 더 이상 사용할 수 없습니다.

대시보드에 대한 자세한 내용은 [사용량 메트릭 보기(대시보드)](/docs/enterprise/monitor-and-track/dashboard/#dashboard-metrics)를 참조하십시오.

#### 대시보드를 비활성화하려면 {#to-disable-the-dashboard}

1.  AWS Management Console에 로그인합니다.

2.  Kiro 콘솔로 전환합니다.

3.  **Settings**를 선택하고 **Kiro Settings** 섹션에서 **Kiro usage dashboard**를 비활성화합니다.

## 대시보드 문제 해결 {#troubleshoot-the-dashboard}

Kiro 대시보드 페이지를 사용할 수 없는 경우 다음을 수행하십시오:

-   **권한 확인**. 대시보드를 보려면 다음 권한이 필요합니다:

    -   `q:ListDashboardMetrics`
    -   `codewhisperer:ListProfiles`
    -   `sso:ListInstances`
    -   `user-subscriptions:ListUserSubscriptions`

    권한에 대한 자세한 내용은 [정책: 관리자가 Kiro를 구성하고 사용자를 구독하도록 허용](../../iam/#policy-allow-administrators-to-configure-kiro-and-subscribe-users)을 참조하십시오.

-   **설정 확인**. Kiro 콘솔에서 **Settings**를 선택하고 **Kiro usage dashboard** 토글이 활성화되어 있는지 확인합니다.

## 대시보드 메트릭 {#dashboard-metrics}

다음 표는 Kiro 대시보드에 표시되는 메트릭을 설명합니다.

| 메트릭 이름 | 설명 |
| --- | --- |
| **Total subscriptions per tier** | 구독 등급(Pro, Pro+, Power)별로 분류된 총 구독을 보여줍니다. 현재 AWS 계정의 모든 그룹에 대한 그룹별 분류 및 총 개수와 구독의 조직 전체 가시성이 활성화된 관리 계정에 로그인한 경우 멤버 계정의 구독을 모두 표시합니다. |
| **Active subscriptions per tier** | 구독 등급(Pro, Pro+, Power)별로 분류된 총 활성 구독을 보여줍니다.<br/><br/>*활성 구독*은 통합 개발 환경(IDE) 또는 CLI에서 Kiro 사용을 시작한 사용자에게 속한 구독입니다. 이러한 구독에 대해 청구됩니다. 활성 구독에 대한 자세한 내용은 [구독 상태](../../subscription-management#subscription-statuses)를 참조하십시오. |
| **Pending subscriptions per tier** | 구독 등급(Pro, Pro+, Power)별로 분류된 총 대기 중인 구독을 보여줍니다.<br/><br/>*대기 중인 구독*은 아직 Kiro를 사용하지 않은 사용자에게 속한 구독입니다. 이러한 구독에 대해 청구되지 않습니다. 대기 중인 구독에 대한 자세한 내용은 [구독 상태](../../subscription-management#subscription-statuses)를 참조하십시오. |
| **Active users** | 일일, 주간 및 월간 기준으로 Kiro를 적극적으로 활용하는 고유 사용자 수를 보여줍니다. 다음과 같은 분류를 포함합니다:<br/>- **클라이언트 유형**(IDE vs. CLI)<br/>- **구독 등급**(Pro, Pro+, Power) |
| **Credits consumed** | 시간 기반 보기(일일, 주간, 월간)와 함께 소비된 총 Kiro 크레딧을 보여줍니다. 다음과 같은 분류를 포함합니다:<br/>- **구독 등급**(Pro, Pro+, Power)<br/>- **클라이언트 유형**(IDE vs. CLI) |
