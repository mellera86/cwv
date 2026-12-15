// Creates the deliberately heavy public/hero.jpg (~5 MB) if it's missing. Runs before every build.
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const out = fileURLToPath(new URL('../public/hero.jpg', import.meta.url));
if (existsSync(out)) process.exit(0);

const width = 3000, height = 2000;
// A warm coffee-brown gradient with grain: the grain keeps the JPEG big, on purpose.
const gradient = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#3b2416"/><stop offset="0.5" stop-color="#8a5a3b"/><stop offset="1" stop-color="#d9b48a"/>
    </linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
  </svg>`,
);
const grain = await sharp({ create: { width, height, channels: 3, noise: { type: 'gaussian', mean: 128, sigma: 32 } } })
  .png()
  .toBuffer();
await sharp(gradient)
  .composite([{ input: grain, blend: 'overlay' }])
  .jpeg({ quality: 90, chromaSubsampling: '4:4:4' })
  .toFile(out);
console.log('Created public/hero.jpg');
