# 세금 관리

이 섹션에서는 Kiro의 세금 징수, VAT 및 청구 주소에 대한 질문에 답변합니다.

## Kiro 구매 시 Amazon Web Services, Inc. 정보가 표시되는 이유는? {#why-do-i-see-information-for-amazon-web-services-inc-for-my-kiro-purchase}

Amazon Web Services, Inc.는 Kiro의 서비스 제공업체입니다. Amazon Web Services, Inc.("AWSI")는 미국에 설립되어 운영됩니다. AWSI는 [여기](https://aws.amazon.com/tax-help/united-states/)에 표시된 주에서 판매세에 등록되어 있습니다. AWSI는 또한 간접세법에서 전자적으로 제공되는 서비스("ESS")의 외국 제공업체가 등록하고 현지 VAT를 징수하도록 요구하는 국가에서 VAT에 등록되어 있습니다. AWSI는 Kiro를 미국에서는 다운로드된 소프트웨어로, 미국 외 지역에서는 ESS로 취급합니다. 귀하의 국가 간접세법에서 요구하는 경우 AWS는 귀하로부터 간접세를 징수하고, 세금 송장을 발행하며, AWS의 이름으로 세무 당국에 송금합니다. 일부 국가에서는 해당 국가에서 유효한 세금 등록 번호("TRN")가 있는 경우 AWS가 귀하로부터 간접세를 징수하고 AWS의 이름으로 세무 당국에 송금할 필요가 없습니다. Stripe 계정 고객 프로필에 TRN을 추가해야 하며, 현지 규정에 따라 VAT를 자체 평가해야 할 수 있습니다.

Kiro 구매 시 세금이 부과되는 관할 구역은 다음과 같습니다:

| 국가 이름 | 세금 징수 대상 | 세율 |
| --- | --- | --- |
| AUSTRALIA | B2C | 10% |
| AUSTRIA | B2B/B2C | 20% |
| BANGLADESH | B2B | 15% |
| BELGIUM | B2B/B2C | 21% |
| BULGARIA | B2C | 20% |
| CANADA | B2B/B2C | 주에 따라 다름 |
| CHILE | B2C | 19% |
| CZECH REPUBLIC | B2B/B2C | 21% |
| FRANCE | B2C | 20% |
| GERMANY | B2C | 19% |
| INDIA | B2C | 18% |
| INDONESIA | B2B/B2C | 11% |
| ISRAEL | N/A | 18% |
| ITALY | B2C | 22% |
| JAPAN | B2B/B2C | 10% |
| KOREA (REPUBLIC OF KOREA) | B2C | 10% |
| MALAYSIA | B2B/B2C | 8% |
| NEPAL | B2B | 13% |
| NETHERLANDS | B2C | 21% |
| NEW ZEALAND | B2C | 15% |
| NORWAY | B2B/B2C | 25% |
| POLAND | B2C | 23% |
| PORTUGAL | B2B/B2C | 23% |
| ROMANIA | B2C | 19% |
| SINGAPORE | B2C | 9% |
| SOUTH AFRICA | B2B/B2C | 15% |
| SPAIN | B2C | 21% |
| SWEDEN | B2B/B2C | 25% |
| SWITZERLAND | B2B/B2C | 8.1% |
| TAIWAN | B2C | 5% |
| THAILAND | B2C | 7% |
| UK | B2C | 20% |
| UNITED ARAB EMIRATES | B2B/B2C | 5% |
| UNITED STATES (US) | B2B/B2C | 주에 따라 다름 |

## AWS는 내 계정에 적용되는 세금을 결정하기 위해 내 위치를 어떻게 결정하나요? {#how-does-aws-determine-my-location-to-determine-the-applicable-taxes-for-my-accounts}

AWS는 Kiro 구매 시 귀하가 제공한 고객 청구 주소를 사용합니다. 입력한 청구 주소가 유효하지 않으면 customer\_tax\_location\_invalid 오류가 발생합니다.

## 저는 B2B(비즈니스) 고객이고 회사의 세금 등록 번호(TRN)가 Stripe/AWS 계정에 있는데 역과세를 사용하고 VAT를 자체 평가하는 대신 VAT가 청구되는 이유는? {#i-am-a-b2b-business-customer-my-companys-tax-registration-number-trn-is-on-our-stripeaws-accounts-so-why-are-we-being-charged-vat-rather-than-using-reverse-charge-and-self-assessing-vat}

Kiro는 다른 플랫폼(AWS 콘솔이 아님)을 사용하여 청구됩니다. AWS 계정에 TRN을 제공한 B2B 고객인 경우 고객 포털을 통해 Kiro 계정에도 포함해야 합니다. 또한 특정 관할 구역에서는 AWS가 B2B 및 B2C 구매 모두에 대해 세금을 부과하고 징수해야 하며, 이러한 관할 구역에서는 AWS가 책임지고 귀하는 자체 평가할 수 없습니다.

## 월 중간에 세금, 계정 또는 청구 주소를 업데이트하면 VAT는 어떻게 계산되나요? {#if-i-update-my-tax-account-or-billing-address-mid-month-how-is-vat-calculated}

AWS는 구매 시점 또는 업그레이드나 갱신과 같은 구독 변경 시점의 청구 주소를 사용합니다.

## VAT 납부에 대한 특별 지위/면제를 받고 있습니다. VAT가 청구되지 않는지 어떻게 확인하나요? {#i-receive-special-statusrelief-from-paying-vat-how-do-i-check-that-i-am-not-charged-vat}

VAT 납부에 대한 특별 지위/면제 상태는 곧 제공될 예정입니다.

## Kiro 구매를 위해 AWS Inc.에서 지원하는 결제 통화 및 결제 방법은 무엇인가요? {#what-payment-currencies-and-payment-methods-are-supported-by-aws-inc-for-kiro-purchases}

모든 주요 신용 카드를 사용할 수 있습니다. Kiro 사용량은 USD로 청구됩니다.

## 내 VAT 송장 및/또는 AWS 판매자가 올바르지 않게 표시됩니다. {#my-vat-invoice-andor-aws-seller-appears-incorrectly}

[Kiro 결제 지원팀](https://support.aws.amazon.com/#/contacts/kiro)에 문의하십시오.

## 어떤 세금 등록 번호(TRN)와 형식이 허용되나요? {#what-tax-registration-numbers-trns-and-formats-are-accepted}

Kiro는 고객이 위치한 국가에서 정한 요구 사항에 따라 TRN을 허용합니다. 고객이 TRN을 추가하면 Kiro는 형식이 올바른지 확인합니다.
