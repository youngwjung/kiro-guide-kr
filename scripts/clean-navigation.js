const fs = require('fs');
const path = require('path');

/**
 * 마크다운 파일에서 불필요한 내용을 제거합니다:
 * 1. 첫 번째 # 헤딩 이전의 모든 내용
 * 2. "페이지 업데이트:" 또는 "Page updated:" 이후의 모든 내용
 */
function cleanMarkdownFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');

  // 첫 번째 # 헤딩 찾기
  let firstHeadingIndex = -1;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].trim().startsWith('# ')) {
      firstHeadingIndex = i;
      break;
    }
  }

  if (firstHeadingIndex === -1) {
    console.log(`⚠️  No heading found in: ${filePath}`);
    return false;
  }

  // "페이지 업데이트:" 또는 "Page updated:" 찾기
  let pageUpdateIndex = -1;
  for (let i = firstHeadingIndex; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith('페이지 업데이트:') || line.startsWith('Page updated:')) {
      pageUpdateIndex = i;
      break;
    }
  }

  // 첫 번째 헤딩부터 시작, "페이지 업데이트:" 이전까지만 유지
  let endIndex = pageUpdateIndex !== -1 ? pageUpdateIndex : lines.length;
  const cleanedContent = lines.slice(firstHeadingIndex, endIndex).join('\n').trimEnd();

  // 파일 저장
  fs.writeFileSync(filePath, cleanedContent + '\n', 'utf8');
  return true;
}

/**
 * 디렉토리의 모든 .md 파일을 재귀적으로 처리합니다.
 */
function cleanDirectory(dirPath) {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  let cleanedCount = 0;

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);

    if (entry.isDirectory()) {
      cleanedCount += cleanDirectory(fullPath);
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      if (cleanMarkdownFile(fullPath)) {
        cleanedCount++;
        console.log(`✓ Cleaned: ${fullPath}`);
      }
    }
  }

  return cleanedCount;
}

function main() {
  console.log('=== Cleaning Navigation from Markdown Files ===\n');

  const docsEn = path.join(__dirname, '../docs-en');
  const docs = path.join(__dirname, '../docs');

  console.log('Cleaning docs-en/...');
  const enCount = cleanDirectory(docsEn);
  console.log(`\n✓ Cleaned ${enCount} files in docs-en/\n`);

  console.log('Cleaning docs/...');
  const krCount = cleanDirectory(docs);
  console.log(`\n✓ Cleaned ${krCount} files in docs/\n`);

  console.log(`=== Total: ${enCount + krCount} files cleaned ===`);
}

main();
