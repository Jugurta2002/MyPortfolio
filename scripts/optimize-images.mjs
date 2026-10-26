// Optional: converts every PNG in public/assets/projects and public/assets/odoo to WebP (max 1600px wide).
// Usage:  npm i -D sharp && node scripts/optimize-images.mjs [--delete]
// Then set SHOT_EXT = 'webp' in src/lib/shots.ts.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const del = process.argv.includes('--delete');
for (const dir of ['public/assets/projects', 'public/assets/odoo']) {
  for (const f of fs.existsSync(dir) ? fs.readdirSync(dir) : []) {
    if (!f.toLowerCase().endsWith('.png')) continue;
    const src = path.join(dir, f);
    const out = src.replace(/\.png$/i, '.webp');
    await sharp(src).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 82 }).toFile(out);
    console.log(f, '->', path.basename(out), Math.round(fs.statSync(src).size / 1024) + ' KB ->', Math.round(fs.statSync(out).size / 1024) + ' KB');
    if (del) fs.unlinkSync(src);
  }
}
