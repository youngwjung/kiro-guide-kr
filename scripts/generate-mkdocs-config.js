const fs = require('fs');
const path = require('path');

// 카테고리 한글 제목 매핑
const categoryTitles = {
  'index': '홈',
  'getting-started': '시작하기',
  'editor': '에디터',
  'specs': '사양(Specs)',
  'chat': '채팅',
  'powers': '파워(Powers)',
  'hooks': '훅(Hooks)',
  'steering': '스티어링(Steering)',
  'skills': '스킬(Skills)',
  'mcp': 'MCP',
  'guides': '가이드',
  'billing': '결제',
  'enterprise': '엔터프라이즈',
  'privacy-and-security': '프라이버시 및 보안',
  'troubleshooting': '문제 해결'
};

// 페이지 제목 한글 매핑 (일부 예시)
const pageTitles = {
  'installation': '설치',
  'authentication': '인증',
  'first-project': '첫 프로젝트',
  'interface': '인터페이스',
  'keyboard-shortcuts': '키보드 단축키',
  'indexing': '인덱싱',
  'source-control': '소스 컨트롤',
  'codebase-context': '코드베이스 컨텍스트',
  'settings': '설정',
  'concepts': '개념',
  'accuracy': '정확성',
  'best-practices': '모범 사례',
  'model-selection': '모델 선택',
  'autopilot': '오토파일럿',
  'slash-commands': '슬래시 명령어',
  'subagents': '서브에이전트',
  'context-management': '컨텍스트 관리',
  'file-attachments': '파일 첨부',
  'code-execution': '코드 실행',
  'web-search': '웹 검색',
  'tool-use': '도구 사용',
  'multi-turn': '멀티턴',
  'streaming': '스트리밍',
  'checkpoints': '체크포인트',
  'creating': '생성하기',
  'types': '타입',
  'actions': '액션',
  'examples': '예시',
  'managing': '관리',
  'security': '보안',
  'setup': '설정',
  'servers': '서버',
  'usage': '사용법',
  'python': 'Python',
  'javascript': 'JavaScript',
  'typescript': 'TypeScript',
  'java': 'Java',
  'go': 'Go',
  'rust': 'Rust',
  'cpp': 'C++',
  'csharp': 'C#',
  'interactive-tutorial': '인터랙티브 튜토리얼',
  'migration-from-v1': 'v1에서 마이그레이션',
  'migration-from-cursor': 'Cursor에서 마이그레이션',
  'migration-from-github-copilot': 'GitHub Copilot에서 마이그레이션',
  'migration-from-windsurf': 'Windsurf에서 마이그레이션',
  'upgrade': '업그레이드',
  'downgrade': '다운그레이드',
  'cancel': '취소',
  'overage': '초과 사용',
  'payment-methods': '결제 수단',
  'invoices': '청구서',
  'refunds': '환불',
  'credits': '크레딧',
  'enterprise-billing': '엔터프라이즈 결제',
  'faq': 'FAQ',
  'subscription': '구독',
  'monitoring': '모니터링',
  'iam': 'IAM',
  'deployment': '배포',
  'compliance': '규정 준수',
  'sso': 'SSO',
  'audit-logs': '감사 로그',
  'api-access': 'API 액세스',
  'custom-models': '커스텀 모델',
  'support': '지원',
  'data-protection': '데이터 보호',
  'infrastructure-security': '인프라 보안',
  'encryption': '암호화',
  'access-control': '접근 제어',
  'incident-response': '사고 대응'
};

// 파일명에서 제목 추출
function getPageTitle(filename) {
  const basename = path.basename(filename, '.md');

  // index.md는 카테고리 제목 사용
  if (basename === 'index') {
    return null; // 카테고리 인덱스로 처리
  }

  // 매핑된 제목이 있으면 사용
  if (pageTitles[basename]) {
    return pageTitles[basename];
  }

  // 없으면 파일명을 타이틀케이스로 변환
  return basename
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// docs 디렉토리 구조 스캔
function scanDocsDirectory(docsDir) {
  const structure = {};

  if (!fs.existsSync(docsDir)) {
    console.log(`Warning: ${docsDir} does not exist yet. Will generate basic structure.`);
    return structure;
  }

  const entries = fs.readdirSync(docsDir, { withFileTypes: true });

  for (const entry of entries) {
    if (entry.isDirectory()) {
      const category = entry.name;
      const categoryPath = path.join(docsDir, category);
      const files = fs.readdirSync(categoryPath)
        .filter(f => f.endsWith('.md'))
        .sort();

      structure[category] = files;
    } else if (entry.name.endsWith('.md')) {
      // 루트 레벨 마크다운 파일
      if (!structure['_root']) {
        structure['_root'] = [];
      }
      structure['_root'].push(entry.name);
    }
  }

  return structure;
}

// MkDocs 네비게이션 생성
function generateNavigation(structure) {
  const nav = [];

  // 홈 페이지
  if (structure['_root'] && structure['_root'].includes('index.md')) {
    nav.push({ '홈': 'index.md' });
  }

  // 카테고리 순서 (계획서 순서대로)
  const categoryOrder = [
    'getting-started',
    'editor',
    'specs',
    'chat',
    'powers',
    'hooks',
    'steering',
    'skills',
    'mcp',
    'guides',
    'billing',
    'enterprise',
    'privacy-and-security',
    'troubleshooting'
  ];

  for (const category of categoryOrder) {
    if (!structure[category]) continue;

    const categoryTitle = categoryTitles[category] || category;
    const files = structure[category];

    if (files.length === 0) continue;

    // 카테고리에 index.md만 있는 경우
    if (files.length === 1 && files[0] === 'index.md') {
      nav.push({
        [categoryTitle]: `${category}/index.md`
      });
    } else {
      // 여러 페이지가 있는 경우
      const pages = [];

      for (const file of files) {
        const pageTitle = getPageTitle(file);
        const filePath = `${category}/${file}`;

        if (file === 'index.md') {
          pages.unshift({ [categoryTitle]: filePath }); // index는 맨 앞에
        } else if (pageTitle) {
          pages.push({ [pageTitle]: filePath });
        }
      }

      if (pages.length > 0) {
        nav.push({
          [categoryTitle]: pages
        });
      }
    }
  }

  return nav;
}

// mkdocs.yml 생성
function generateMkDocsConfig(docsDir = 'docs') {
  console.log('=== MkDocs Configuration Generator ===\n');

  // 디렉토리 구조 스캔
  const structure = scanDocsDirectory(docsDir);
  console.log('Scanned directory structure:');
  console.log(JSON.stringify(structure, null, 2));

  // 네비게이션 생성
  const nav = generateNavigation(structure);

  // YAML 설정 생성
  const config = {
    site_name: 'Kiro 한글 가이드',
    site_description: 'Kiro.dev 공식 문서 한글 번역',
    site_url: 'https://youngwjung.github.io/kiro-guide-kr/',
    repo_url: 'https://github.com/youngwjung/kiro-guide-kr',
    repo_name: 'youngwjung/kiro-guide-kr',

    theme: {
      name: 'material',
      language: 'kr',
      palette: [
        {
          scheme: 'default',
          primary: 'indigo',
          accent: 'indigo',
          toggle: {
            icon: 'material/brightness-7',
            name: '다크 모드로 전환'
          }
        },
        {
          scheme: 'slate',
          primary: 'indigo',
          accent: 'indigo',
          toggle: {
            icon: 'material/brightness-4',
            name: '라이트 모드로 전환'
          }
        }
      ],
      features: [
        'navigation.instant',
        'navigation.tracking',
        'navigation.tabs',
        'navigation.sections',
        'navigation.expand',
        'navigation.top',
        'search.suggest',
        'search.highlight',
        'content.code.copy',
        'content.code.annotate'
      ]
    },

    plugins: [
      'search'
    ],

    markdown_extensions: [
      'pymdownx.highlight',
      'pymdownx.superfences',
      'pymdownx.inlinehilite',
      'pymdownx.keys',
      'pymdownx.tabbed',
      'pymdownx.tasklist',
      'admonition',
      'attr_list',
      'def_list',
      'footnotes',
      'meta',
      'toc'
    ],

    nav: nav
  };

  // YAML 문자열 생성 (간단한 버전)
  let yaml = `# Kiro 한글 가이드 - MkDocs 설정
# 자동 생성됨 - scripts/generate-mkdocs-config.js

site_name: ${config.site_name}
site_description: ${config.site_description}
site_url: ${config.site_url}
repo_url: ${config.repo_url}
repo_name: ${config.repo_name}

theme:
  name: material
  language: kr
  palette:
    # 라이트 모드
    - scheme: default
      primary: indigo
      accent: indigo
      toggle:
        icon: material/brightness-7
        name: 다크 모드로 전환
    # 다크 모드
    - scheme: slate
      primary: indigo
      accent: indigo
      toggle:
        icon: material/brightness-4
        name: 라이트 모드로 전환
  features:
    - navigation.instant
    - navigation.tracking
    - navigation.tabs
    - navigation.sections
    - navigation.expand
    - navigation.top
    - search.suggest
    - search.highlight
    - content.code.copy
    - content.code.annotate

plugins:
  - search

markdown_extensions:
  - pymdownx.highlight:
      anchor_linenums: true
  - pymdownx.superfences
  - pymdownx.inlinehilite
  - pymdownx.keys
  - pymdownx.tabbed:
      alternate_style: true
  - pymdownx.tasklist:
      custom_checkbox: true
  - admonition
  - attr_list
  - def_list
  - footnotes
  - meta
  - toc:
      permalink: true

nav:
`;

  // 네비게이션 추가
  function addNavItems(items, indent = 1) {
    const spaces = '  '.repeat(indent);
    for (const item of items) {
      for (const [title, value] of Object.entries(item)) {
        if (typeof value === 'string') {
          yaml += `${spaces}- ${title}: ${value}\n`;
        } else if (Array.isArray(value)) {
          yaml += `${spaces}- ${title}:\n`;
          addNavItems(value, indent + 1);
        }
      }
    }
  }

  addNavItems(nav);

  // 파일 저장
  fs.writeFileSync('mkdocs.yml', yaml, 'utf8');
  console.log('\n✓ Generated: mkdocs.yml');

  return config;
}

// 메인 함수
function main() {
  try {
    generateMkDocsConfig('docs');

    console.log('\n=== Next Steps ===');
    console.log('1. Install MkDocs Material:');
    console.log('   pip install mkdocs-material');
    console.log('');
    console.log('2. Preview locally:');
    console.log('   mkdocs serve');
    console.log('');
    console.log('3. Deploy to GitHub Pages:');
    console.log('   mkdocs gh-deploy');
    console.log('');
    console.log('✓ Configuration generated successfully!');
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

// 실행
if (require.main === module) {
  main();
}

module.exports = { generateMkDocsConfig };
