# 온보딩 빠른 시작

## 대상 {#audience}

팀을 Kiro에 온보딩하고 구독을 관리하려는 관리자인 경우 이 페이지와 **Enterprise** 섹션을 읽으십시오.

**정보**

자세한 온보딩 지침은 [팀을 Kiro에 구독하기](../subscribe)를 참조하십시오.

## 팀을 Kiro에 온보딩하려면 {#to-onboard-your-team-to-kiro}

1.  아직 없는 경우 **AWS 계정을 생성**합니다([AWS 계정 생성](https://docs.aws.amazon.com/accounts/latest/reference/manage-acct-creating.html) 참조).

2.  **AWS 계정에 로그인**합니다. AWS 루트 사용자 또는 권한이 있는 역할을 가진 사용자로 로그인할 수 있습니다. 또는 [관리자가 최소 권한으로 Kiro를 사용하도록 허용](../iam/#policy-allow-administrators-to-configure-kiro-and-subscribe-users)합니다.

3.  AWS 계정에서 **AWS IAM Identity Center를 활성화**합니다. 디렉토리에 사용자를 추가하거나 외부 ID 공급자(IdP)에 연결합니다. IAM Identity Center 인스턴스를 처음 설정하는 경우 [IAM Identity Center 시작하기](https://docs.aws.amazon.com/singlesignon/latest/userguide/getting-started.html)를 참조하십시오.

4.  **Kiro 프로필을 생성하고 사용자를 구독**합니다. AWS 콘솔 내에서 Kiro 콘솔로 이동하고 사용 가능한 UI를 사용하여 프로필을 생성하고 사용자를 구독합니다. 프로필은 사용자 ID를 Kiro 구독 및 설정과 연결하는 접착제입니다. Kiro 프로필이 생성되고 연결되면 사용자와 그룹을 가져오고 [팀을 Kiro에 구독](../subscribe)할 수 있습니다.

5.  **사용자가 이메일을 확인하도록 합니다**. 구독된 후 24시간 이내에 사용자는 Kiro IDE 및 Kiro CLI의 다운로드 지침과 로그인 지침이 포함된 이메일을 받아야 합니다.
