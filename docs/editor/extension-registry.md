IDECLIAutonomous

[시작하기](/docs/)

[에디터](/docs/editor/interface/)

[인터페이스](/docs/editor/interface/)

[키보드 단축키](/docs/editor/keyboard-shortcuts/)

[코드베이스 인덱싱](/docs/editor/codebase-indexing/)

[소스 컨트롤](/docs/editor/source-control/)

[멀티 루트 워크스페이스](/docs/editor/multi-root-workspaces/)

[Kiroignore](/docs/editor/kiroignore/)

[확장 레지스트리](/docs/editor/extension-registry/)

[사양(Specs)](/docs/specs/)

[채팅](/docs/chat/)

[파워(Powers)](/docs/powers/)

[훅(Hooks)](/docs/hooks/)

[스티어링(Steering)](/docs/steering/)[에이전트 스킬](/docs/skills/)

[MCP](/docs/mcp/)

[가이드](/docs/guides/)

[개인 결제](/docs/billing/)

[엔터프라이즈 결제](/docs/enterprise/getting-started/)

[문제 해결](/docs/troubleshooting/)

[프라이버시 및 보안](/docs/privacy-and-security/)

1.  [문서](/docs)

3.  [IDE](/docs)

5.  [에디터](/docs/editor/interface)

7.  확장 레지스트리

이 페이지에서

# 사용자 지정 확장 레지스트리

기본적으로 Kiro는 [https://open-vsx.org](https://open-vsx.org)의 확장 마켓플레이스를 사용합니다. 예를 들어 검증된 확장 프로그램의 제한된 세트를 포함하는 조직의 프라이빗 레지스트리와 같이 다른 확장 레지스트리를 사용하도록 Kiro를 구성할 수 있습니다.

## 다른 확장 마켓플레이스 구성[](#configuring-a-different-extension-marketplace)

디스크에서 `product.json` 파일을 찾습니다. 정확한 위치는 플랫폼에 따라 다릅니다:

-   macOS: `/Applications/Kiro.app/Contents/Resources/app/product.json`
-   Windows: `C:\Program Files\Kiro\resources\app\product.json`
-   Linux: `/usr/lib/code/product.json`

에디터에서 `product.json` 파일을 열고 `extensionsGallery` 속성을 찾습니다. 해당 속성 내에서 `https://open-vsx.org` 대신 프라이빗 레지스트리를 가리키도록 `serviceUrl`, `itemUrl` 및 `resourceUrlTemplate`을 업데이트합니다.

예를 들어 사용자 지정 레지스트리가 [https://registry.example.com](https://registry.example.com)에 호스팅된 경우 `extensionsGallery` 속성을 다음과 같이 업데이트합니다:

json

`"extensionsGallery": {     "serviceUrl": "https://registry.example.com/vscode/gallery",     "itemUrl": "https://registry.example.com/vscode/item",     "resourceUrlTemplate": "https://registry.example.com/vscode/unpkg/{publisher}/{name}/{version}/{path}",     "controlUrl": "",     "recommendationsUrl": "",     "nlsBaseUrl": "",     "publisherUrl": "" }`

조직의 모든 Kiro 설치가 사용자 지정 확장 레지스트리를 사용하도록 구성하려면 엔드포인트 관리, Mobile Device Management(MDM) 솔루션 또는 이와 유사한 것을 사용하여 모든 장치에서 위의 `product.json` 업데이트를 수행합니다.

페이지 업데이트: 2026년 2월 3일

[Kiroignore](/docs/editor/kiroignore/)

[사양(Specs)](/docs/specs/)

이 페이지에서

-   [다른 확장 마켓플레이스 구성](#configuring-a-different-extension-marketplace)

* * *
