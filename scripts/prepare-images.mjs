// One-off asset preparation. Run: npm run prepare-images
// 1. Resizes the client's photos (some are 10–13 MB) into src/assets/photos/
// 2. Turns the grey-on-white partner logos into white-on-transparent, trimmed PNGs in src/assets/partners/
import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const photoSrc = path.join(root, 'Weboldal képek', 'Weboldal képek');
const logoSrc = path.join(root, 'Weboldal partner logók', 'Weboldal partner logók');
const photoOut = path.join(root, 'src', 'assets', 'photos');
const logoOut = path.join(root, 'src', 'assets', 'partners');

const slug = (s) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/\.[a-z]+$/, '')
    .replace(/_logo$/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

await mkdir(photoOut, { recursive: true });
await mkdir(logoOut, { recursive: true });

for (const f of await readdir(photoSrc)) {
  if (!/\.(jpe?g|png)$/i.test(f)) continue;
  const out = path.join(photoOut, `${slug(f)}.jpg`);
  await sharp(path.join(photoSrc, f))
    .rotate()
    .resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(out);
  console.log('photo', f, '->', path.basename(out));
}

// Logos: alpha = darkness of the pixel, colour = white. Then trim and fit into a common box
// whose size is scaled by the logo's ink area so wide and compact logos look equally heavy.
for (const f of await readdir(logoSrc)) {
  if (!/\.png$/i.test(f)) continue;
  const { data, info } = await sharp(path.join(logoSrc, f))
    .flatten({ background: '#ffffff' })
    .greyscale()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const rgba = Buffer.alloc(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    const v = data[i];
    // Background is ~#fefefe; ink is grey. Stretch so the ink becomes fully opaque.
    let a = (250 - v) / (250 - 140);
    a = Math.max(0, Math.min(1, a));
    rgba[i * 4] = 255;
    rgba[i * 4 + 1] = 255;
    rgba[i * 4 + 2] = 255;
    rgba[i * 4 + 3] = Math.round(a * 255);
  }
  const trimmed = await sharp(rgba, { raw: { width, height, channels: 4 } })
    .trim({ threshold: 1 })
    .png()
    .toBuffer({ resolveWithObject: true });
  const out = path.join(logoOut, `${slug(f)}.png`);
  await sharp(trimmed.data)
    .resize({ width: 640, height: 320, fit: 'inside', withoutEnlargement: true })
    .png({ compressionLevel: 9 })
    .toFile(out);
  console.log('logo', f, '->', path.basename(out), `${trimmed.info.width}x${trimmed.info.height}`);
}
