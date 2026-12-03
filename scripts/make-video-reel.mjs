// Reel from real job videos: cut clips to 9:16, soft crossfades, caption overlay (social/job-reel.html) and an end card.
// node scripts/make-video-reel.mjs social/reels/<name>.json social/out/<name>-silent.mp4 [--stills 1,5,9]
// Spec: { folder, chip, fade, scenes:[{ src, in, dur, cx?, cy?, caption:[line, line], accent, voice }], end:{ dur, headline, accent, text, chips, voice } }
//   cx / cy = where to crop (0 left/top, 0.5 centre, 1 right/bottom). Also writes <out>.voice.json (timed lines for make-voice.mjs)
//   and prints the total length for make-music.mjs. puppeteer-core and ffmpeg-static live in social/ (cd social && npm install).
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const req = createRequire(path.resolve('social/package.json'));
const puppeteer = req('puppeteer-core');
const ffmpeg = req('ffmpeg-static');

const [, , specFile, out, flag, list] = process.argv;
const FPS = 30, W = 1080, H = 1920;
const spec = JSON.parse(fs.readFileSync(specFile, 'utf8'));
const F = spec.fade ?? .3;

// Timeline: each clip starts when the previous one starts to fade out
let t = 0;
const scenes = spec.scenes.map((s, i) => { const start = i ? t : 0; t = start + s.dur - F; return { ...s, start }; });
const endStart = t, total = +(endStart + spec.end.dur).toFixed(2);
const overlaySpec = { chip: spec.chip, scenes: scenes.map((s) => ({ start: s.start, dur: s.dur, caption: s.caption, accent: s.accent })), end: { ...spec.end, start: endStart }, total };
scenes.forEach((s, i) => console.log(`${String(i + 1).padStart(2)}  ${s.start.toFixed(2)}s  ${s.caption.join(' ')}`));
console.log(`end ${endStart.toFixed(2)}s, total ${total}s`);

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true,
  args: ['--allow-file-access-from-files', '--hide-scrollbars', '--force-device-scale-factor=1'],
});
const page = await browser.newPage();
await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(path.resolve('social/job-reel.html')).href, { waitUntil: 'networkidle0' });
await page.evaluate(async (s) => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); window.setup(s); }, overlaySpec);

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'jobreel-'));
// 1. Base video: clips cropped to fill 1080x1920, light clean-up (upscale, slight contrast and sharpening), crossfades, navy end card
const args = ['-y', '-hide_banner', '-loglevel', 'error'];
scenes.forEach((s) => args.push('-ss', String(s.in), '-t', String(s.dur + .1), '-i', path.join(spec.folder, s.src)));
args.push('-f', 'lavfi', '-i', `color=c=0x0E1A35:s=${W}x${H}:r=${FPS}:d=${spec.end.dur}`);
const chains = scenes.map((s, i) => `[${i}:v]scale=${W}:${H}:force_original_aspect_ratio=increase:flags=lanczos,crop=${W}:${H}:(in_w-${W})*${s.cx ?? .5}:(in_h-${H})*${s.cy ?? .5},fps=${FPS},eq=contrast=1.05:saturation=1.08,unsharp=5:5:0.5,setsar=1,format=yuv420p,trim=duration=${s.dur},setpts=PTS-STARTPTS[c${i}]`);
chains.push(`[${scenes.length}:v]format=yuv420p,setsar=1[c${scenes.length}]`);
let last = 'c0';
const starts = [...scenes.map((s) => s.start), endStart];
for (let i = 1; i <= scenes.length; i++) { chains.push(`[${last}][c${i}]xfade=transition=fade:duration=${F}:offset=${starts[i].toFixed(3)}[x${i}]`); last = `x${i}`; }
const base = path.join(tmp, 'base.mp4');
execFileSync(ffmpeg, [...args, '-filter_complex', chains.join(';'), '-map', `[${last}]`, '-t', String(total), '-c:v', 'libx264', '-crf', '15', '-preset', 'medium', '-pix_fmt', 'yuv420p', base], { stdio: 'inherit' });

if (flag === '--stills') {
  fs.mkdirSync(out, { recursive: true });
  for (const x of list.split(',').map(Number)) {
    await page.evaluate((v) => window.render(v), x);
    const ov = path.join(tmp, 'ov.png');
    await page.screenshot({ path: ov, type: 'png', omitBackground: true });
    execFileSync(ffmpeg, ['-y', '-hide_banner', '-loglevel', 'error', '-ss', String(x), '-i', base, '-i', ov, '-filter_complex', '[0][1]overlay', '-frames:v', '1', path.join(out, `t${x.toFixed(2)}.jpg`)]);
  }
  console.log('stills in', out);
} else {
  // 2. Overlay frames (transparent PNG), 3. composite
  const n = Math.round(total * FPS);
  for (let i = 0; i < n; i++) {
    await page.evaluate((v) => window.render(v), i / FPS);
    await page.screenshot({ path: path.join(tmp, `o${String(i).padStart(4, '0')}.png`), type: 'png', omitBackground: true });
  }
  execFileSync(ffmpeg, ['-y', '-hide_banner', '-loglevel', 'error', '-i', base, '-framerate', String(FPS), '-i', path.join(tmp, 'o%04d.png'),
    '-filter_complex', '[0][1]overlay=format=auto,format=yuv420p', '-c:v', 'libx264', '-crf', '17', '-preset', 'slow', '-movflags', '+faststart', path.resolve(out)], { stdio: 'inherit' });
  const lines = [...scenes.filter((s) => s.voice).map((s) => ({ t: +(s.start + .35).toFixed(2), text: s.voice })), ...(spec.end.voice ? [{ t: +(endStart + .6).toFixed(2), text: spec.end.voice }] : [])];
  fs.writeFileSync(out.replace(/\.mp4$/, '.voice.json'), JSON.stringify(lines, null, 1));
  console.log('wrote', out, `${n} frames, ${total} s`);
}
fs.rmSync(tmp, { recursive: true, force: true });
await browser.close();
