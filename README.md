# Kiro 한글 가이드

[Kiro.dev](https://kiro.dev) 공식 문서의 한글 번역 프로젝트입니다.

## 📖 소개

Kiro는 AI 기반 코드 편집기로, Claude를 활용한 강력한 개발 도구입니다. 이 프로젝트는 Kiro의 공식 문서를 한글로 번역하여 한국어 사용자들이 더 쉽게 Kiro를 학습하고 활용할 수 있도록 돕습니다.

### 번역 진행 상황

**✅ 번역 완료 (14개 / 91개 페이지, 15%)**

- ✅ **Getting Started** (3개 페이지) - 설치, 인증, 첫 프로젝트
- ✅ **Editor** (7개 페이지) - 인터페이스, 단축키, 인덱싱, 소스 컨트롤
- ✅ **Specs** (4개 페이지) - 개념, 정확성, 모범 사례

**🚧 진행 예정**

- ⏳ **Chat** (13개 페이지) - 모델 선택, 오토파일럿, 슬래시 명령어
- ⏳ **Powers** (3개 페이지) - 설치, 생성
- ⏳ **Hooks** (7개 페이지) - 타입, 액션, 예시, 관리
- ⏳ **Steering** (1개 페이지)
- ⏳ **Skills** (1개 페이지)
- ⏳ **MCP** (5개 페이지) - 설정, 서버, 사용, 보안
- ⏳ **Guides** (16개 페이지) - 언어별 가이드, 튜토리얼
- ⏳ **Billing** (11개 페이지) - 업그레이드, 결제, 환불
- ⏳ **Enterprise** (12개 페이지) - 구독, 모니터링, IAM
- ⏳ **Privacy & Security** (7개 페이지) - 데이터 보호, 규정 준수
- ⏳ **Troubleshooting** (1개 페이지)

**총 91개 페이지** (CLI 및 Autonomous Agent 문서 제외)

### 제외된 문서

- ❌ CLI 문서 (~72개 페이지)
- ❌ Autonomous Agent 문서 (12개 페이지)

## 🚀 빠른 시작

### 온라인에서 보기

[GitHub Pages에서 보기](https://youngwjung.github.io/kiro-guide-kr/)

### 로컬에서 실행

```bash
# 저장소 클론
git clone https://github.com/youngwjung/kiro-guide-kr.git
cd kiro-guide-kr

# 의존성 설치 (MkDocs)
pip install mkdocs-material

# 로컬 서버 실행
mkdocs serve

# 브라우저에서 http://127.0.0.1:8000 접속
```

## 📁 프로젝트 구조

```
kiro-guide-kr/
├── docs/                          # 번역된 한글 문서
│   ├── index.md                   # 메인 페이지
│   ├── getting-started/           # 시작하기
│   ├── editor/                    # 에디터
│   ├── specs/                     # 사양
│   ├── chat/                      # 채팅
│   ├── powers/                    # 파워
│   ├── hooks/                     # 훅
│   ├── mcp/                       # MCP
│   ├── guides/                    # 가이드
│   ├── billing/                   # 결제
│   ├── enterprise/                # 엔터프라이즈
│   ├── privacy-and-security/      # 프라이버시 및 보안
│   └── troubleshooting/           # 문제 해결
├── docs-en/                       # 영문 원본 (번역 전)
├── assets/                        # 미디어 파일
│   ├── images/                    # 이미지
│   └── videos/                    # 비디오
├── scripts/                       # 자동화 스크립트
│   ├── urls.json                  # URL 목록
│   ├── fetch-pages.js             # 페이지 수집
│   ├── download-media.js          # 미디어 다운로드
│   └── generate-mkdocs-config.js  # MkDocs 설정 생성
├── mkdocs.yml                     # MkDocs 설정
└── README.md                      # 프로젝트 문서
```

## 🛠️ 개발 가이드

### 환경 설정

```bash
# Node.js 의존성 설치
npm install

# Python 의존성 설치 (MkDocs)
pip install mkdocs-material
```

### 스크립트 실행

#### 1. 페이지 수집 (영문 원본)

```bash
npm run fetch
```

- Kiro.dev에서 HTML 페이지를 다운로드
- Markdown으로 변환
- `docs-en/` 디렉토리에 저장

#### 2. 미디어 다운로드

```bash
npm run download-media
```

- 이미지와 비디오를 로컬에 다운로드
- `assets/` 디렉토리에 저장
- Markdown 파일의 경로를 로컬 경로로 업데이트

#### 3. MkDocs 설정 생성

```bash
npm run generate-mkdocs
```

- `docs/` 디렉토리 구조를 스캔
- `mkdocs.yml` 자동 생성
- 네비게이션 구조 설정

#### 4. 번역

번역은 Claude AI를 사용하여 수동으로 진행됩니다:

1. `docs-en/` 디렉토리의 영문 원본을 읽음
2. 한글로 번역 (기술 용어는 영문 병기)
3. `docs/` 디렉토리에 저장

### 로컬 미리보기

```bash
# 개발 서버 실행
mkdocs serve

# 또는 npm script 사용
npm run serve
```

### GitHub Pages 배포

```bash
# GitHub Pages에 자동 배포
mkdocs gh-deploy

# 또는 npm script 사용
npm run deploy
```

## 📝 번역 가이드라인

### 번역 원칙

1. **정확성**: 원문의 의미를 정확히 전달
2. **자연스러움**: 한국어 독자가 이해하기 쉽게 의역
3. **용어 일관성**: 동일한 기술 용어는 전체 문서에서 일관되게 번역
4. **코드 보존**: 코드 블록, URL, 파일 경로는 변경하지 않음
5. **형식 유지**: Markdown 구조 유지
6. **존댓말**: "~합니다" 체 사용

### 주요 용어 번역

| 영문 | 한글 |
|------|------|
| Agent | 에이전트 |
| Hook | 훅 |
| Spec/Specification | 사양(spec) |
| Power | 파워 |
| Steering | 스티어링 |
| MCP (Model Context Protocol) | MCP (번역 안 함) |
| Autopilot | 오토파일럿 |
| Checkpoint | 체크포인트 |
| Subagent | 서브에이전트 |
| Context | 컨텍스트 |

### 코드 블록 예시

```markdown
# 영문 원본
Install Kiro using npm:
\`\`\`bash
npm install -g kiro
\`\`\`

# 번역 후
npm을 사용하여 Kiro를 설치합니다:
\`\`\`bash
npm install -g kiro
\`\`\`
```

## 🤝 기여하기

번역 개선 및 오류 수정에 대한 기여를 환영합니다!

### 기여 방법

1. 저장소 Fork
2. 새 브랜치 생성 (`git checkout -b feature/improve-translation`)
3. 변경사항 커밋 (`git commit -m '번역 개선: Getting Started 페이지'`)
4. 브랜치에 Push (`git push origin feature/improve-translation`)
5. Pull Request 생성

### 리포트할 내용

- 번역 오류 또는 개선 제안
- 깨진 링크 또는 이미지
- 오타 및 문법 오류
- 기술적 부정확성

## 📄 라이선스

이 프로젝트는 교육 목적으로 만들어졌습니다. 원본 문서의 저작권은 [Kiro.dev](https://kiro.dev)에 있습니다.

## 🔗 관련 링크

- [Kiro.dev 공식 사이트](https://kiro.dev)
- [Kiro.dev 공식 문서 (영문)](https://kiro.dev/docs)
- [GitHub Repository](https://github.com/youngwjung/kiro-guide-kr)
- [GitHub Pages (한글 문서)](https://youngwjung.github.io/kiro-guide-kr/)

## 📮 문의

번역 관련 문의사항은 [Issues](https://github.com/youngwjung/kiro-guide-kr/issues)에 남겨주세요.

---

**Note**: 이 프로젝트는 비공식 번역 프로젝트이며, Kiro.dev 공식 프로젝트가 아닙니다.
