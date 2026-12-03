// Record an animated Reel page (one that exposes window.render(t) and window.TOTAL) to an MP4.
// node scripts/make-reel.mjs social/reel-pigeon.html social/out/reel-pigeon.mp4
// Stills only (to check frames): node scripts/make-reel.mjs social/reel-pigeon.html social/out/reel-check --stills 0.8,2.3,4.9,6.4,8.9,11.5
// puppeteer-core and ffmpeg-static live in social/ (cd social && npm install), not in the website build.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const req = createRequire(path.resolve('social/package.json'));
const puppeteer = req('puppeteer-core');
const ffmpeg = req('ffmpeg-static');

const [, , html, out, flag, list] = process.argv;
const FPS = +(process.env.REEL_FPS || 60), W = 1080, H = 1920;
const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--allow-file-access-from-files', '--hide-scrollbars', '--force-device-scale-factor=1'],
});
const page = await browser.newPage();
await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(path.resolve(html)).href, { waitUntil: 'networkidle0' });
await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });

if (flag === '--stills') {
  fs.mkdirSync(out, { recursive: true });
  for (const t of list.split(',').map(Number)) {
    await page.evaluate((x) => window.render(x), t);
    await page.screenshot({ path: path.join(out, `t${t.toFixed(2)}.jpg`), type: 'jpeg', quality: 85 });
  }
  console.log('stills in', out);
} else {
  const total = await page.evaluate(() => window.TOTAL);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'reel-'));
  const n = Math.round(total * FPS);
  for (let i = 0; i < n; i++) {
    await page.evaluate((x) => window.render(x), i / FPS);
    await page.screenshot({ path: path.join(tmp, `f${String(i).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 93 });
  }
  execFileSync(ffmpeg, ['-y', '-framerate', String(FPS), '-i', path.join(tmp, 'f%04d.jpg'),
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '17', '-preset', 'slow', '-movflags', '+faststart', path.resolve(out)], { stdio: 'ignore' });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log('wrote', out, `${n} frames, ${total} s`);
}
await browser.close();
