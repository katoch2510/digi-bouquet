import fs from 'fs';
import https from 'https';
import path from 'path';

const OUT_DIR = path.join(process.cwd(), 'public', 'flowers');

const filesToDownload = {
  'red_rose': 'File:Red_rose.png',
  'sunflower': 'File:Sunflower_transparent.png',
  'pink_tulip': 'File:Tulip_flower_pink.png',
  'white_lily': 'File:White_lily.png',
  'blue_orchid': 'File:Blue_Orchid.png' // Or something similar
};

async function getImageUrl(fileName) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(fileName)}&prop=imageinfo&iiprop=url&format=json`;
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          const pages = json.query.pages;
          const pageId = Object.keys(pages)[0];
          if (pageId === '-1' || !pages[pageId].imageinfo) {
             console.warn('Could not find image info for:', fileName);
             resolve(null);
          } else {
             resolve(pages[pageId].imageinfo[0].url);
          }
        } catch(e) { reject(e); }
      });
    }).on('error', reject);
  });
}

async function downloadImage(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'DigiBouquetDownloadScript/1.0' } }, (res) => {
       if (res.statusCode === 301 || res.statusCode === 302) {
          return downloadImage(res.headers.location, dest).then(resolve).catch(reject);
       }
       const file = fs.createWriteStream(dest);
       res.pipe(file);
       file.on('finish', () => {
         file.close();
         resolve();
       });
    }).on('error', reject);
  });
}

(async () => {
  for (const [key, searchName] of Object.entries(filesToDownload)) {
    console.log(`Getting URL for ${key}...`);
    const imgUrl = await getImageUrl(searchName);
    if (imgUrl) {
       console.log(`Downloading ${key} from ${imgUrl}`);
       await downloadImage(imgUrl, path.join(OUT_DIR, `${key}.png`));
    } else {
       console.log(`Failed to find ${key}, skipping...`);
    }
  }
  console.log("Finished downloading robust transparent flowers!");
})();
