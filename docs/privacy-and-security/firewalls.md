# Kiro용 방화벽, 프록시 서버 또는 데이터 경계 구성

방화벽, 프록시 서버 또는 [데이터 경계](https://aws.amazon.com/identity/data-perimeters-on-aws/)를 사용하는 경우 Kiro가 예상대로 작동하도록 다음 URL 및 Amazon Resource Names(ARN)에 대한 트래픽을 허용 목록에 추가해야 합니다.

## 허용 목록에 추가할 일반 URL {#general-urls-to-allowlist}

다음 URL에서 다음을 교체하십시오:

-   `idc-directory-id-or-alias`를 IAM Identity Center 인스턴스의 디렉토리 ID 또는 별칭으로 교체합니다. IAM Identity Center에 대한 자세한 내용은 AWS IAM Identity Center User Guide의 [IAM Identity Center란 무엇입니까?](https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html)를 참조하십시오.

-   `sso-region`을 IAM Identity Center 인스턴스가 활성화된 AWS 리전으로 교체합니다.

| URL | 목적 |
| --- | --- |
| <idc-directory-id-or-alias>.awsapps.com | 인증 |
| oidc.<sso-region>.amazonaws.com | 인증 |
| \*.sso.<sso-region>.amazonaws.com | 인증 |
| \*.sso-portal.<sso-region>.amazonaws.com | 인증 |
| \*.aws.dev | 인증 |
| \*.awsstatic.com | 인증 |
| \*.console.aws.a2z.com | 인증 |
| \*.sso.amazonaws.com | 인증 |
| [https://aws-toolkit-language-servers.amazonaws.com/](https://aws-toolkit-language-servers.amazonaws.com/)\* | Kiro, 언어 처리 |
| [https://aws-language-servers.us-east-1.amazonaws.com/](https://aws-language-servers.us-east-1.amazonaws.com/)\* | Kiro, 언어 처리 |
| [https://client-telemetry.us-east-1.amazonaws.com](https://client-telemetry.us-east-1.amazonaws.com) | Kiro, 텔레메트리 |
| [https://cognito-identity.us-east-1.amazonaws.com](https://cognito-identity.us-east-1.amazonaws.com) | Kiro, 텔레메트리 |
| [https://prod.us-east-1.telemetry.desktop.kiro.dev](https://prod.us-east-1.telemetry.desktop.kiro.dev) | 텔레메트리 |
| [https://prod.us-east-1.auth.desktop.kiro.dev](https://prod.us-east-1.auth.desktop.kiro.dev) | 인증 |
