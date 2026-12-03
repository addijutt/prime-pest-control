// "Local Tips" collage for an area page: 4 photos in a 2 x 2 grid, in the same order as the 4 tips.
// node scripts/make-tips-collage.mjs <area-slug> <photo1> <photo2> <photo3> <photo4>
// Photos: any size (they are cropped to fill their panel). Writes public/assets/img/jobs/pest-control-<slug>-tips.webp
// (1200 x 900, white gutters, under 250 KB). Then set src + an alt that names the 4 tips on the area's tips brief.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

sharp.cache(false);
const [, , slug, ...photos] = process.argv;
if (!slug || photos.length !== 4) {
  console.error('Usage: node scripts/make-tips-collage.mjs <area-slug> <photo1> <photo2> <photo3> <photo4>');
  process.exit(1);
}
const W = 1200, H = 900, GAP = 10;
const pw = (W - GAP) / 2, ph = (H - GAP) / 2;
const panels = await Promise.all(
  photos.map((p) => sharp(fs.readFileSync(p)).rotate().resize(Math.round(pw), Math.round(ph), { fit: 'cover', position: 'attention' }).toBuffer()),
);
const base = sharp({ create: { width: W, height: H, channels: 3, background: '#ffffff' } }).composite(
  panels.map((input, i) => ({ input, left: (i % 2) * Math.round(pw + GAP), top: Math.floor(i / 2) * Math.round(ph + GAP) })),
);
const flat = await base.png().toBuffer();
let quality = 82, buf = await sharp(flat).webp({ quality }).toBuffer();
while (buf.length > 250 * 1024 && quality > 50) buf = await sharp(flat).webp({ quality: (quality -= 6) }).toBuffer();
const out = path.join('public/assets/img/jobs', `pest-control-${slug}-tips.webp`);
fs.writeFileSync(out, buf);
console.log(`${out}  ${Math.round(buf.length / 1024)} KB  q${quality}`);
