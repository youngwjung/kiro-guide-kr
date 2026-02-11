# 엔터프라이즈 결제

팀을 Kiro에 구독하면 다음 서비스 등급 중에서 선택할 수 있습니다: **Kiro Pro**, **Kiro Pro+**, **Kiro Power**. 사용 패턴에 따라 더 높은 등급은 사용자에게 Kiro에서 사용할 수 있는 더 많은 크레딧을 제공합니다.

크레딧은 각 요청에 따라 부분적으로 소비됩니다. 간단한 편집과 짧은 프롬프트는 복잡하고 긴 작업보다 적은 크레딧을 사용합니다. 이는 부분 크레딧이 크레딧 할당에서 더 많은 가치를 얻을 수 있음을 의미합니다.

## 등급 비교 {#tier-comparison}

| 등급 | 크레딧 | 초과 사용 |
| --- | --- | --- |
| Pro | 1,000 | 옵트인 |
| Pro+ | 2,000 | 옵트인 |
| Power | 10,000 | 옵트인 |

Kiro에 구독한 각 사용자에 대해 매월 청구됩니다. 자세한 내용은 [Kiro 가격 책정](https://kiro.dev/pricing/)을 참조하십시오.

## 사용자를 두 번 구독했습니다. 이중 청구되나요? {#ive-subscribed-a-user-twice-will-i-be-double-billed}

경우에 따라 다릅니다.

사용자가 *동일한 Kiro 프로필*에서 두 번 구독된 경우(예: 두 개의 다른 그룹에서), 두 번 청구되지 *않습니다*. 대신 사용자에게 할당된 가장 높은 등급의 구독 가격을 지불합니다. 예: Alice가 그룹 A에서 Pro 등급으로, 그룹 B에서 Pro+ 등급으로 구독된 경우 Alice에 대해 Pro+ 등급 가격을 지불합니다.

사용자가 *다른 Kiro 프로필*에서 두 번 구독된 경우(예: 두 개의 다른 AWS 리전에서), 두 번 청구됩니다. 예: Bob이 유럽(프랑크푸르트)의 프로필 A와 미국 동부(버지니아 북부)의 프로필 B에서 구독된 경우 Bob에 대해 두 번 청구됩니다.

## 비례 배분 고려 사항 {#proration-considerations}

-   월 중간에 사용자를 **구독 취소**하면 지난 달에 대해 전액을 지불합니다. 취소는 다음 달 초에 적용됩니다.
-   월 중간에 구독을 **업그레이드**하면 하위 등급 구독에 대해 환불되고 상위 등급 구독에 대해 전액 청구됩니다.
-   월 중간에 구독을 **다운그레이드**하면 상위 등급 구독에 대해 전액을 지불하고 다음 달부터 하위 등급 구독에 대해 청구됩니다.

## 청구서 보기 {#viewing-your-bill}

-   AWS 콘솔의 Billing and Cost Management 서비스에서 청구서를 볼 수 있습니다. Kiro 비용은 **Kiro** 아래의 **Charges by service** 탭에 나열됩니다. Billing and Cost Management 서비스에 대한 자세한 내용은 *AWS Billing User Guide*의 [AWS Billing and Cost Management란 무엇입니까?](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/billing-what-is.html)를 참조하십시오.
-   AWS Billing and Cost Management를 통해 리소스 ID로 특정 사용자에 대한 Kiro 구독 비용을 식별할 수 있습니다. 이렇게 하려면 Billing and Cost Management 콘솔의 [Data Exports](https://console.aws.amazon.com/costmanagement/home#/bcm-data-exports)에서 **Include resource IDs** 옵션이 선택된 표준 데이터 내보내기 또는 레거시 CUR 내보내기를 생성합니다. 자세한 내용은 *AWS Data Exports User Guide*의 [데이터 내보내기 생성](https://docs.aws.amazon.com/cur/latest/userguide/dataexports-create.html?icmpid=docs_costmanagement_hp-dataexports-export-type)을 참조하십시오.
