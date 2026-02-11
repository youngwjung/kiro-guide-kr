# 개념

## AWS IAM Identity Center {#aws-iam-identity-center}

Kiro 구독자의 사용자 ID를 관리할 중앙 위치를 제공하는 AWS 서비스입니다.

## AWS 리전 {#aws-region}

AWS가 데이터 센터를 클러스터링하는 전 세계의 물리적 위치입니다. Kiro 관리자와 관련된 두 가지 AWS 리전이 있습니다:

-   IAM Identity Center 인스턴스가 활성화된 리전입니다. 여기에서 사용자 ID가 관리되고 구독이 저장됩니다.
-   Kiro 프로필이 생성된 리전입니다. 여기에서 데이터가 저장되며 IAM Identity Center 인스턴스의 리전과 다를 수 있습니다.

리전에 대한 자세한 내용은 [지원되는 리전](../supported-regions)을 참조하십시오.

## 그룹 {#group}

IAM Identity Center 내의 사용자 모음입니다. 그룹을 Kiro에 구독하면 그룹 내의 사용자가 개별적으로 구독됩니다. (그룹 구독이라는 개념은 없습니다.)

## Kiro 콘솔 {#kiro-console}

Kiro 구독을 생성 및 관리하고 설정을 제어하는 AWS 콘솔 내의 콘솔입니다. Kiro 콘솔은 AWS 서비스 드롭다운 목록에 **Kiro**로 표시됩니다.

## Kiro 크레딧 {#kiro-credits}

Kiro의 AI 기반 기능 사용을 측정하는 소비 단위입니다. AI 기능과 상호 작용할 때 크레딧이 소비되며 구독 등급에 따라 보충됩니다.

## Kiro 엔터프라이즈 사용자 {#kiro-enterprise-user}

AWS 콘솔을 통해 Kiro 구독 등급에 추가되고 구독된 사용자로, IAM Identity Center를 통해 Kiro에 액세스할 수 있습니다.

## Kiro 프로필 {#kiro-profile}

주어진 AWS 계정 및 리전의 엔터프라이즈 사용자에게 관리 설정 및 구독을 정의하고 적용하는 관리 추상화입니다. Kiro 프로필은 AWS 계정(관리 또는 멤버)과 해당 계정의 리전 조합에 해당합니다. 이는 주어진 리전의 각 AWS 계정에 대해 하나의 프로필만 가질 수 있음을 의미합니다. Kiro 콘솔을 통해 Kiro 프로필을 설정합니다.

## Kiro 구독 등급 {#kiro-subscription-tier}

미리 결정된 수의 Kiro 크레딧이 있는 고유한 가격 플랜입니다.
