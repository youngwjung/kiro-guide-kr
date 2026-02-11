const https = require('https');
const fs = require('fs');
const path = require('path');

// 누락된 이미지 목록
const images = [
  '62d5ca21.gif',
  'ffe60530.png',
  '62859c38.png',
  '03a4496d.png',
  '58b7356e.png',
  'f57f3dd2.png',
  'a2a43985.gif',
  '1b04d811.png',
  '4a08faa7.png',
  '71052ac2.png',
  'ccd25b8f.png',
  'bcca1929.png',
  'a273456e.png',
  'aab7363f.png',
  'fa3e3630.gif',
  '1f8da8a9.gif',
  '40cbe73a.gif',
  '0db5380d.gif',
  'f53d1b5a.png'
];

const baseUrl = 'https://kiro.dev/assets/images/';
const outputDir = path.join(__dirname, '../docs/assets/images');

// 디렉토리가 없으면 생성
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

function downloadImage(filename) {
  return new Promise((resolve, reject) => {
    const url = baseUrl + filename;
    const outputPath = path.join(outputDir, filename);

    console.log(`Downloading: ${filename}`);

    const options = {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    };

    https.get(url, options, (response) => {
      if (response.statusCode === 200) {
        const fileStream = fs.createWriteStream(outputPath);
        response.pipe(fileStream);

        fileStream.on('finish', () => {
          fileStream.close();
          console.log(`✓ Downloaded: ${filename}`);
          resolve();
        });
      } else {
        console.log(`✗ Failed (${response.statusCode}): ${filename}`);
        resolve(); // Continue with other images
      }
    }).on('error', (err) => {
      console.log(`✗ Error: ${filename} - ${err.message}`);
      resolve(); // Continue with other images
    });
  });
}

async function downloadAll() {
  console.log('=== Downloading Images ===\n');

  for (const filename of images) {
    await downloadImage(filename);
  }

  console.log('\n=== Download Complete ===');
}

downloadAll();
