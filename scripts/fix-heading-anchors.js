const fs = require('fs');
const path = require('path');

/**
 * 마크다운 헤딩의 앵커 형식을 MkDocs 형식으로 변경합니다.
 * Before: ## 제목[](#anchor-id)
 * After:  ## 제목 {#anchor-id}
 */
function fixHeadingAnchors(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');

  // 정규식: 헤딩 레벨 (##), 제목, [](#anchor-id) 패턴
  // 패턴: (#{1,6})\s+(.+?)\[\]\(#([^)]+)\)
  const regex = /(#{1,6})\s+(.+?)\[\]\(#([^)]+)\)/g;

  let fixedContent = content.replace(regex, (match, hashes, title, anchorId) => {
    // 제목 끝의 공백 제거
    const cleanTitle = title.trim();
    return `${hashes} ${cleanTitle} {#${anchorId}}`;
  });

  // 변경사항이 있으면 파일 저장
  if (fixedContent !== content) {
    fs.writeFileSync(filePath, fixedContent, 'utf8');
    return true;
  }

  return false;
}

/**
 * 디렉토리의 모든 .md 파일을 재귀적으로 처리합니다.
 */
function processDirectory(dirPath) {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  let fixedCount = 0;

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);

    if (entry.isDirectory()) {
      fixedCount += processDirectory(fullPath);
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      if (fixHeadingAnchors(fullPath)) {
        fixedCount++;
        console.log(`✓ Fixed: ${fullPath}`);
      }
    }
  }

  return fixedCount;
}

function main() {
  console.log('=== Fixing Heading Anchors ===\n');

  const docsEn = path.join(__dirname, '../docs-en');
  const docs = path.join(__dirname, '../docs');

  console.log('Fixing docs-en/...');
  const enCount = processDirectory(docsEn);
  console.log(`\n✓ Fixed ${enCount} files in docs-en/\n`);

  console.log('Fixing docs/...');
  const krCount = processDirectory(docs);
  console.log(`\n✓ Fixed ${krCount} files in docs/\n`);

  console.log(`=== Total: ${enCount + krCount} files fixed ===`);
}

main();
