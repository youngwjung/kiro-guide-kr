# 팀을 Kiro에 구독하기

## 전제 조건 {#prerequisites}

시작하기 전에 다음이 있는지 확인하십시오:

-   **AWS 계정** - 아직 없는 경우 [AWS 계정을 생성](https://docs.aws.amazon.com/accounts/latest/reference/manage-acct-creating.html)할 수 있습니다.
-   **AWS 권한** - Kiro 관리자는 Kiro 사용자를 구독하고 관리하기 위해 AWS의 Kiro 콘솔에 액세스할 수 있는 권한이 있어야 합니다. 필요한 최소 권한은 [정책: 관리자가 Kiro를 구성하고 사용자를 구독하도록 허용](../iam/#policy-allow-administrators-to-configure-kiro-and-subscribe-users)에 설명되어 있습니다.
-   **AWS IAM Identity Center** - Kiro에 구독하려는 사용자의 ID가 있는 IAM Identity Center 인스턴스가 AWS 계정에 설정되어 있어야 합니다. IAM Identity Center 인스턴스는 [지원되는 AWS 리전](../supported-regions)에 있어야 합니다.
-   **사용자 및 그룹** - IAM Identity Center의 기본 제공 디렉토리 또는 IAM Identity Center에 연결된 외부 ID 공급자(IdP)에 사용자와 그룹을 추가할 수 있습니다. 자세한 내용은 [IAM Identity Center 시작하기](https://docs.aws.amazon.com/singlesignon/latest/userguide/getting-started.html)를 참조하십시오.

## Kiro 프로필 생성 {#create-the-kiro-profile}

1.  AWS Management Console에 로그인합니다.
2.  Kiro 콘솔로 전환합니다.
3.  [Kiro 프로필](../concepts/#kiro-profile)을 생성하고 사용자 데이터를 저장하기 위해 선호하는 [지원되는 AWS 리전](../supported-regions)에 있는지 확인합니다.
4.  **Sign up for Kiro** 버튼을 선택합니다.
5.  **Create Kiro profile** 대화 상자의 내용을 검토한 다음 **Enable**을 선택합니다. Kiro 프로필이 생성됩니다.
6.  *(선택 사항) 필요에 따라 **Settings** 페이지에서 다른 이름이나 설명으로 프로필을 편집합니다.*

## 팀을 Kiro에 구독 {#subscribe-your-team-to-kiro}

1.  아직 Kiro 콘솔에 있지 않은 경우 전환합니다.
2.  [Kiro 프로필](../concepts/#kiro-profile)을 생성한 AWS 리전에 있는지 확인합니다.
3.  **Users & Groups** 페이지에서 **Users** 또는 **Groups** 탭을 선택합니다.
4.  **Add user** 또는 **Add group** 버튼을 선택합니다. 각 등급에 대한 세부 정보와 함께 [Kiro 구독 등급](../concepts/#kiro-subscription-tier)(Pro, Pro+, Power)을 선택할 수 있는 대화 상자가 나타납니다.
5.  원하는 구독 등급을 선택하고 **Continue**를 선택합니다.
6.  검색창에서 선택한 등급에 구독하려는 그룹 또는 사용자를 검색하거나 드롭다운에서 선택합니다.
7.  그룹 또는 사용자는 IAM Identity Center에서 사용 가능한 항목으로 자동 채워집니다.
8.  선택하고 **Assign**을 선택합니다. 이제 사용자 또는 그룹이 구독됩니다.
