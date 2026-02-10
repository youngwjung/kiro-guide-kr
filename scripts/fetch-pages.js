const puppeteer = require('puppeteer');
const cheerio = require('cheerio');
const TurndownService = require('turndown');
const { gfm } = require('turndown-plugin-gfm');
const fs = require('fs');
const path = require('path');

// Turndown 설정
const turndownService = new TurndownService({
  headingStyle: 'atx',
  codeBlockStyle: 'fenced',
  fence: '```',
  emDelimiter: '*',
  strongDelimiter: '**',
  linkStyle: 'inlined',
  bulletListMarker: '-'
});

// GitHub Flavored Markdown 플러그인 사용
turndownService.use(gfm);

// 코드 블록 처리 개선
turndownService.addRule('fencedCodeBlock', {
  filter: function(node) {
    return node.nodeName === 'PRE' && node.firstChild && node.firstChild.nodeName === 'CODE';
  },
  replacement: function(content, node) {
    const code = node.firstChild;
    const language = code.className.replace('language-', '') || '';
    const codeContent = code.textContent || code.innerText || '';
    return '\n```' + language + '\n' + codeContent + '\n```\n';
  }
});

// URLs 로드
const urlsData = JSON.parse(fs.readFileSync(path.join(__dirname, 'urls.json'), 'utf8'));

// 디렉토리 생성 헬퍼
function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

// URL에서 파일 경로 생성
function urlToFilePath(url, baseDir) {
  // /docs/getting-started/installation/ → docs-en/getting-started/installation.md
  let cleanPath = url.replace(/^\/docs\//, '').replace(/\/$/, '');

  // 루트 페이지 처리
  if (!cleanPath) {
    cleanPath = 'index';
  }

  const filePath = path.join(baseDir, cleanPath + '.md');
  return filePath;
}

// HTML에서 메인 콘텐츠 추출
function extractMainContent($) {
  // 다양한 셀렉터 시도 (일반적인 문서 사이트 패턴)
  const selectors = [
    'article',
    'main article',
    '[role="main"]',
    '.markdown-body',
    '.content',
    '.documentation',
    '.docs-content',
    'main',
    '#content'
  ];

  for (const selector of selectors) {
    const element = $(selector);
    if (element.length > 0) {
      console.log(`  ✓ Found content with selector: ${selector}`);
      return element.html();
    }
  }

  // 폴백: body 전체
  console.log('  ⚠ Using fallback: body');
  return $('body').html();
}

// 단일 페이지 가져오기
async function fetchPage(url, category, browser) {
  try {
    const fullUrl = urlsData.baseUrl + url;
    console.log(`\nFetching: ${fullUrl}`);

    // 새 페이지 열기
    const page = await browser.newPage();

    // 페이지 접속
    await page.goto(fullUrl, {
      waitUntil: 'networkidle2',
      timeout: 30000
    });

    // 콘텐츠가 로드될 때까지 대기
    await page.waitForSelector('main, article, .content', {
      timeout: 10000
    }).catch(() => {
      console.log('  ⚠ Main content selector not found, using body');
    });

    // HTML 가져오기
    const html = await page.content();

    // 페이지 닫기
    await page.close();

    // HTML 파싱
    const $ = cheerio.load(html);

    // 메인 콘텐츠 추출
    const mainContent = extractMainContent($);

    if (!mainContent || mainContent.trim().length === 0) {
      console.error(`  ✗ No content found for ${url}`);
      return false;
    }

    // 마크다운 변환
    const markdown = turndownService.turndown(mainContent);

    if (!markdown || markdown.trim().length === 0) {
      console.error(`  ✗ Converted markdown is empty for ${url}`);
      return false;
    }

    // 파일 저장
    const filePath = urlToFilePath(url, 'docs-en');
    ensureDir(path.dirname(filePath));
    fs.writeFileSync(filePath, markdown, 'utf8');

    console.log(`  ✓ Saved to: ${filePath}`);
    console.log(`  ✓ Size: ${markdown.length} characters`);

    return true;
  } catch (error) {
    console.error(`  ✗ Error fetching ${url}:`, error.message);
    return false;
  }
}

// 메인 함수
async function main() {
  console.log('=== Kiro Documentation Fetcher ===\n');
  console.log(`Base URL: ${urlsData.baseUrl}`);

  let totalPages = 0;
  let successCount = 0;
  let failCount = 0;

  // Puppeteer 브라우저 시작
  console.log('Launching browser...');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  console.log('✓ Browser launched\n');

  try {
    // 카테고리별로 순차 처리
    for (const [category, urls] of Object.entries(urlsData.categories)) {
      console.log(`\n>>> Category: ${category} (${urls.length} pages)`);

      for (const url of urls) {
        totalPages++;
        const success = await fetchPage(url, category, browser);

        if (success) {
          successCount++;
        } else {
          failCount++;
        }

        // 요청 간 딜레이 (서버 부하 방지)
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
    }
  } finally {
    // 브라우저 종료
    await browser.close();
    console.log('\n✓ Browser closed');
  }

  // 결과 요약
  console.log('\n=== Summary ===');
  console.log(`Total pages: ${totalPages}`);
  console.log(`✓ Success: ${successCount}`);
  console.log(`✗ Failed: ${failCount}`);
  console.log('\n✓ Fetching completed!');
  console.log('Next step: Run "npm run download-media" to download images and videos.');
}

// 실행
main().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
