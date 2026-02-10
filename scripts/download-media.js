const axios = require('axios');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

// 설정
const baseUrl = 'https://kiro.dev';
const docsDir = 'docs-en';
const assetsDir = 'assets';
const imagesDir = path.join(assetsDir, 'images');
const videosDir = path.join(assetsDir, 'videos');

// 디렉토리 생성
function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

ensureDir(imagesDir);
ensureDir(videosDir);

// URL에서 파일 확장자 추출
function getFileExtension(url) {
  const match = url.match(/\.([a-zA-Z0-9]+)(\?|$)/);
  return match ? match[1] : 'bin';
}

// URL을 로컬 파일명으로 변환
function urlToFilename(url) {
  const hash = crypto.createHash('md5').update(url).digest('hex').substring(0, 8);
  const ext = getFileExtension(url);
  const filename = `${hash}.${ext}`;
  return filename;
}

// 절대 URL로 변환
function resolveUrl(url, baseUrl) {
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  if (url.startsWith('//')) {
    return 'https:' + url;
  }
  if (url.startsWith('/')) {
    return baseUrl + url;
  }
  return url;
}

// 미디어 파일 다운로드
async function downloadMedia(url, targetDir) {
  try {
    const fullUrl = resolveUrl(url, baseUrl);
    const filename = urlToFilename(fullUrl);
    const targetPath = path.join(targetDir, filename);

    // 이미 다운로드된 경우 스킵
    if (fs.existsSync(targetPath)) {
      console.log(`  ↓ Cached: ${filename}`);
      return filename;
    }

    console.log(`  → Downloading: ${fullUrl}`);

    const response = await axios.get(fullUrl, {
      responseType: 'arraybuffer',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
      },
      timeout: 60000,
      maxContentLength: 100 * 1024 * 1024 // 100MB
    });

    fs.writeFileSync(targetPath, response.data);
    console.log(`  ✓ Saved: ${filename} (${(response.data.length / 1024).toFixed(2)} KB)`);

    return filename;
  } catch (error) {
    console.error(`  ✗ Failed to download ${url}:`, error.message);
    return null;
  }
}

// 마크다운에서 이미지/비디오 URL 추출 및 교체
async function processMarkdownFile(filePath) {
  console.log(`\nProcessing: ${filePath}`);

  let content = fs.readFileSync(filePath, 'utf8');
  let modified = false;
  let imageCount = 0;
  let videoCount = 0;

  // 이미지 패턴: ![alt](url) 또는 <img src="url">
  const imageRegex = /!\[([^\]]*)\]\(([^)]+)\)|<img[^>]+src=["']([^"']+)["']/g;
  let match;

  const replacements = [];

  while ((match = imageRegex.exec(content)) !== null) {
    const url = match[2] || match[3];
    if (!url) continue;

    // 이미 로컬 경로면 스킵
    if (url.startsWith('../assets/') || url.startsWith('./assets/')) {
      continue;
    }

    imageCount++;
    console.log(`  Found image: ${url}`);

    const filename = await downloadMedia(url, imagesDir);
    if (filename) {
      // 현재 파일 기준 상대 경로 계산
      const depth = filePath.split('/').length - 2; // docs-en 제외
      const relativePath = '../'.repeat(depth) + `assets/images/${filename}`;

      replacements.push({
        original: match[0],
        replacement: match[2] ? `![${match[1]}](${relativePath})` : `<img src="${relativePath}"`
      });

      modified = true;
    }

    // 딜레이
    await new Promise(resolve => setTimeout(resolve, 500));
  }

  // 비디오 패턴: <video src="url"> 또는 <source src="url">
  const videoRegex = /<video[^>]+src=["']([^"']+)["']|<source[^>]+src=["']([^"']+)["']/g;

  while ((match = videoRegex.exec(content)) !== null) {
    const url = match[1] || match[2];
    if (!url) continue;

    // 이미 로컬 경로면 스킵
    if (url.startsWith('../assets/') || url.startsWith('./assets/')) {
      continue;
    }

    videoCount++;
    console.log(`  Found video: ${url}`);

    const filename = await downloadMedia(url, videosDir);
    if (filename) {
      const depth = filePath.split('/').length - 2;
      const relativePath = '../'.repeat(depth) + `assets/videos/${filename}`;

      replacements.push({
        original: match[0],
        replacement: match[0].replace(url, relativePath)
      });

      modified = true;
    }

    await new Promise(resolve => setTimeout(resolve, 500));
  }

  // 교체 적용
  for (const { original, replacement } of replacements) {
    content = content.replace(original, replacement);
  }

  // 수정된 경우 파일 저장
  if (modified) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`  ✓ Updated: ${imageCount} images, ${videoCount} videos`);
  } else {
    console.log(`  ○ No media found`);
  }

  return { imageCount, videoCount };
}

// 모든 마크다운 파일 처리
async function processAllMarkdown(dir) {
  const stats = {
    totalFiles: 0,
    totalImages: 0,
    totalVideos: 0
  };

  function scanDirectory(currentDir) {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(currentDir, entry.name);

      if (entry.isDirectory()) {
        scanDirectory(fullPath);
      } else if (entry.isFile() && entry.name.endsWith('.md')) {
        stats.totalFiles++;
        processMarkdownFile(fullPath).then(({ imageCount, videoCount }) => {
          stats.totalImages += imageCount;
          stats.totalVideos += videoCount;
        });
      }
    }
  }

  scanDirectory(dir);

  return stats;
}

// 메인 함수
async function main() {
  console.log('=== Kiro Media Downloader ===\n');

  if (!fs.existsSync(docsDir)) {
    console.error(`Error: ${docsDir} directory not found.`);
    console.error('Please run "npm run fetch" first.');
    process.exit(1);
  }

  // 모든 마크다운 파일 찾기
  const files = [];
  function scanDir(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        scanDir(fullPath);
      } else if (entry.name.endsWith('.md')) {
        files.push(fullPath);
      }
    }
  }
  scanDir(docsDir);

  console.log(`Found ${files.length} markdown files\n`);

  let totalImages = 0;
  let totalVideos = 0;

  // 순차 처리
  for (const file of files) {
    const { imageCount, videoCount } = await processMarkdownFile(file);
    totalImages += imageCount;
    totalVideos += videoCount;
  }

  // 결과 요약
  console.log('\n=== Summary ===');
  console.log(`Processed files: ${files.length}`);
  console.log(`✓ Images downloaded: ${totalImages}`);
  console.log(`✓ Videos downloaded: ${totalVideos}`);
  console.log('\n✓ Media download completed!');
}

// 실행
main().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
