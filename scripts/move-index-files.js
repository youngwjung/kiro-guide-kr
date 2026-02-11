const fs = require('fs');
const path = require('path');

/**
 * 루트에 있는 카테고리 인덱스 파일들을 각 디렉토리의 index.md로 이동합니다.
 * 예: chat.md → chat/index.md
 */
function moveIndexFiles(docsDir) {
  const entries = fs.readdirSync(docsDir, { withFileTypes: true });
  let movedCount = 0;

  for (const entry of entries) {
    if (entry.isFile() && entry.name.endsWith('.md') && entry.name !== 'index.md') {
      const baseName = path.basename(entry.name, '.md');
      const sourceFile = path.join(docsDir, entry.name);
      const targetDir = path.join(docsDir, baseName);

      // 해당 디렉토리가 존재하는지 확인
      if (fs.existsSync(targetDir) && fs.statSync(targetDir).isDirectory()) {
        const targetFile = path.join(targetDir, 'index.md');

        // 파일 이동
        fs.renameSync(sourceFile, targetFile);
        movedCount++;
        console.log(`✓ Moved: ${entry.name} → ${baseName}/index.md`);
      }
    }
  }

  return movedCount;
}

function main() {
  console.log('=== Moving Category Index Files ===\n');

  const docsEn = path.join(__dirname, '../docs-en');
  const docs = path.join(__dirname, '../docs');

  console.log('Moving files in docs-en/...');
  const enCount = moveIndexFiles(docsEn);
  console.log(`\n✓ Moved ${enCount} files in docs-en/\n`);

  console.log('Moving files in docs/...');
  const krCount = moveIndexFiles(docs);
  console.log(`\n✓ Moved ${krCount} files in docs/\n`);

  console.log(`=== Total: ${enCount + krCount} files moved ===`);
}

main();
