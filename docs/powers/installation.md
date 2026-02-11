# Powers 설치

Powers는 큐레이션된 파트너, 커뮤니티가 구축한 powers 또는 팀의 프라이빗 도구 등 무엇을 사용하든 쉽게 발견하고 설치할 수 있도록 설계되었습니다. 발견, 설치 및 구성은 IDE 또는 kiro.dev 웹사이트를 통해 이루어집니다.

⚠️ 참고: Kiro powers는 별도의 약관이 적용될 수 있는 타사 도구입니다. 신뢰할 수 있는 출처의 서버만 설치하고 문서 및 라이선스를 검토하세요. Kiro는 타사 powers에 대해 책임을 지지 않습니다.

## 큐레이션된 powers 설치 {#install-curated-powers}

Datadog, Dynatrace, Figma, Neon, Netlify, Postman, Supabase, Stripe, Strands SDK, AWS Aurora를 포함한 런치 파트너의 powers를 탐색합니다.

### kiro.dev에서 {#from-kirodev}

1.  [kiro.dev/powers](https://kiro.dev/powers)에서 powers를 탐색합니다
2.  power를 선택하고 **Install**을 클릭합니다
3.  Kiro IDE가 열리고 한 번의 클릭으로 설치를 완료할 수 있습니다

### IDE에서 {#from-the-ide}

1.  powers 패널을 엽니다 → **번개 아이콘이 있는 Ghosty 아이콘**을 클릭합니다 👻⚡
2.  power를 선택하여 세부 정보를 확인합니다
3.  **Install** → **Confirm**을 선택합니다

이제 **Try the power**를 사용하여 power 온보딩을 진행할 수 있습니다. 해당 power와 관련된 질문을 할 때마다 Kiro 에이전트가 자동으로 활성화되어 사용합니다.

### MCP가 포함된 Powers {#powers-with-mcps}

Model Context Protocol (MCP) 통합이 포함된 power를 설치하면 Kiro가 Powers 섹션 아래의 `~/.kiro/settings/mcp.json` 구성 파일에 MCP 서버를 자동으로 등록합니다.

## 사용자 정의 powers 설치 {#install-custom-powers}

사용자 정의 powers에는 최소한 다음이 필요합니다:

1.  **POWER.md** - 메타데이터 및 문서
2.  **mcp.json** - MCP 서버 구성 (MCP 도구를 사용하는 경우)
3.  **steering/** - 워크플로우별 가이드 파일 (선택 사항이지만 권장)

### 공개 GitHub URL에서 {#from-public-github-url}

1.  Powers 패널 → **Add power from GitHub**
2.  저장소 URL 입력: `https://github.com/user/power-repo`
3.  **Install** 클릭

power는 저장소 루트에 유효한 POWER.md 파일이 있어야 합니다.

### 로컬 경로에서 {#from-local-path}

프라이빗 저장소에서 생성하거나 관리하는 powers의 경우 저장소를 로컬로 복제하고 로컬 경로에서 설치합니다.

1.  Powers 패널 → **Add power from Local Path**
2.  POWER.md가 포함된 power 디렉토리를 선택합니다
3.  **Install** 클릭

**예시 구조:**

`my-custom-power/ ├── POWER.md              # 필수 ├── mcp.json              # MCP 서버를 사용하는 경우 └── steering/             # 선택적 가이드 파일     └── workflow.md`

## Powers 업데이트 {#update-powers}

power를 최신 버전으로 업데이트하려면:

1.  Powers 패널 → power → **Check for updates**
2.  변경 사항 검토
3.  **Update** 클릭

power가 원격 저장소에서 새로고침되고 최신 버전이 적용됩니다.
