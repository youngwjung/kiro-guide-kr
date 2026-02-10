const fs = require('fs');
const path = require('path');

// sitemap.xml 읽기
const sitemap = fs.readFileSync(path.join(__dirname, 'sitemap.xml'), 'utf8');

// URL 추출
const urlRegex = /<loc>(https:\/\/kiro\.dev\/docs\/[^<]+)<\/loc>/g;
const urls = [];
let match;

while ((match = urlRegex.exec(sitemap)) !== null) {
  const url = match[1].replace('https://kiro.dev', '');

  // CLI와 autonomous-agent 제외
  if (url.includes('/docs/cli/') || url.includes('/docs/autonomous-agent/')) {
    continue;
  }

  urls.push(url);
}

// 중복 제거 및 정렬
const uniqueUrls = [...new Set(urls)].sort();

console.log(`Found ${uniqueUrls.length} unique documentation URLs\n`);

// 카테고리별로 그룹핑
const categories = {};

uniqueUrls.forEach(url => {
  // /docs/ 제거
  const path = url.replace(/^\/docs\/?/, '');

  if (!path) {
    // 루트 docs 페이지
    if (!categories['index']) {
      categories['index'] = [];
    }
    categories['index'].push('/docs/');
    return;
  }

  // 첫 번째 세그먼트로 카테고리 결정
  const segments = path.split('/').filter(s => s);
  const category = segments[0];

  if (!categories[category]) {
    categories[category] = [];
  }

  categories[category].push(url);
});

// 카테고리별 통계 출력
console.log('=== Categories ===');
for (const [category, urls] of Object.entries(categories).sort()) {
  console.log(`${category}: ${urls.length} pages`);
}

// urls.json 생성
const output = {
  baseUrl: 'https://kiro.dev',
  totalPages: uniqueUrls.length,
  lastUpdated: new Date().toISOString(),
  categories: categories
};

fs.writeFileSync(
  path.join(__dirname, 'urls.json'),
  JSON.stringify(output, null, 2),
  'utf8'
);

console.log('\n✓ Generated: scripts/urls.json');
console.log(`✓ Total pages: ${uniqueUrls.length}`);
console.log('\nNext step: Run "npm run fetch" to download all pages');
