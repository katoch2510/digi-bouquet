import fs from 'fs';
import https from 'https';
import path from 'path';

const flowers = [
  { id: 'red_rose', urls: ['https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Rose_flower_PNG11.png/800px-Rose_flower_PNG11.png', 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f339.png'] },
  { id: 'sunflower', urls: ['https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Sunflower_transparent.png/800px-Sunflower_transparent.png', 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f33b.png'] },
  { id: 'pink_tulip', urls: ['https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Tulip_flower_pink.png/800px-Tulip_flower_pink.png', 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f337.png'] },
  { id: 'white_lily', urls: ['https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Lily_PNG12.png/800px-Lily_PNG12.png', 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f33c.png'] },
  { id: 'blue_orchid', urls: ['https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Orchid_transparent_background.png/800px-Orchid_transparent_background.png', 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f33a.png'] }
];

async function downloadFallback(urls, dest) {
  for (const url of urls) {
     try {
       await new Promise((resolve, reject) => {
         https.get(url, { headers: {'User-Agent': 'Mozilla/5.0'} }, (res) => {
            if (res.statusCode === 200 || res.statusCode === 301 || res.statusCode === 302) {
               // Handle redirects if needed, but assuming simple 200 for now or pipe
               const file = fs.createWriteStream(dest);
               res.pipe(file);
               file.on('finish', () => resolve());
            } else {
               reject(new Error(`Status ${res.statusCode}`));
            }
         }).on('error', reject);
       });
       console.log("Success: " + url + " -> " + dest);
       return;
     } catch (e) {
       console.log("Failed: " + url);
     }
  }
}

(async () => {
  if (!fs.existsSync('public/flowers')) fs.mkdirSync('public/flowers', { recursive: true });
  for (const f of flowers) {
    await downloadFallback(f.urls, `public/flowers/${f.id}.png`);
  }
})();
