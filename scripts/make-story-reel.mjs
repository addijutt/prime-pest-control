// Voice-led Reel from real job videos: one continuous, natural voice read sets the timing, the clips are cut to it,
// subtitles follow the voice word by word, music sits under it. Each Reel can use its own overlay style.
// node scripts/make-story-reel.mjs social/reels/<name>.json <outDir> [--stills 1,5,9]
// Spec: { folder, overlay, tag, voice, rate, music (warm|airy|still), fade,
//         scenes:[{ src, in, cx?, cy?, label, say }], end:{ kicker, headline, accent, text, chips, say } }
// Writes <outDir>/<name>-voice.mp4 (voice + music), -music.mp4 (music only), -silent.mp4, and a cover frame.
// Voice: Microsoft neural voices via msedge-tts (online, only the script text is sent). Tools live in social/ (cd social && npm install).
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const req = createRequire(path.resolve('social/package.json'));
const puppeteer = req('puppeteer-core');
const ffmpeg = req('ffmpeg-static');
const { MsEdgeTTS, OUTPUT_FORMAT } = req('msedge-tts');

const [, , specFile, outDir, flag, list] = process.argv;
const spec = JSON.parse(fs.readFileSync(specFile, 'utf8'));
const name = path.basename(specFile, '.json');
const FPS = 30, W = 1080, H = 1920, F = spec.fade ?? .3, LEAD = .45;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'story-'));
fs.mkdirSync(outDir, { recursive: true });
const run = (args) => execFileSync(ffmpeg, ['-y', '-hide_banner', '-loglevel', 'error', ...args], { stdio: 'inherit' });
const duration = (f) => { const m = spawnSync(ffmpeg, ['-hide_banner', '-i', f], { encoding: 'utf8' }).stderr.match(/Duration: (\d+):(\d+):([\d.]+)/); return m ? +m[1] * 3600 + +m[2] * 60 + +m[3] : 0; };

// 1. Voice: the whole script in one read (natural flow), with the time of every word
const parts = [...spec.scenes.map((s) => s.say), spec.end.say];
const tts = new MsEdgeTTS();
await tts.setMetadata(spec.voice || 'en-US-AvaMultilingualNeural', OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3, { wordBoundaryEnabled: true });
const { audioFilePath: voiceFile, metadataFilePath } = await tts.toFile(tmp, parts.join(' '), { rate: spec.rate || '+0%' });
tts.close();
const words = JSON.parse(fs.readFileSync(metadataFilePath, 'utf8')).Metadata.filter((m) => m.Type === 'WordBoundary')
  .map((m) => ({ t: LEAD + m.Data.Offset / 1e7, d: m.Data.Duration / 1e7, text: m.Data.text.Text }));
// Give each word its punctuation back (for subtitles) and find where each part starts
const tokens = parts.map((p) => p.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)));
const flat = tokens.flat();
if (flat.length !== words.length) console.warn(`!! ${flat.length} script words, ${words.length} spoken words: subtitles may drift`);
words.forEach((w, i) => { if (flat[i] && flat[i].replace(/[^A-Za-z0-9']/g, '').toLowerCase().startsWith(w.text.replace(/[^A-Za-z0-9']/g, '').toLowerCase().slice(0, 3))) w.text = flat[i]; });
let k = 0; const partStart = tokens.map((tk) => { const w = words[Math.min(k, words.length - 1)]; k += tk.length; return w.t; });
const last = words[words.length - 1];
const starts = spec.scenes.map((s, i) => (i ? +(partStart[i] - .25).toFixed(2) : 0));
const endStart = +(partStart[parts.length - 1] - .35).toFixed(2);
const total = +(last.t + last.d + 1.8).toFixed(2);
spec.scenes.forEach((s, i) => console.log(`${String(i + 1).padStart(2)}  ${starts[i].toFixed(2)}s  ${s.say}`));
console.log(`end ${endStart}s, total ${total}s`);

// 2. Base video: each clip cut to its voice length (held on its last frame if the clip is shorter), crossfades, end background
const args = [];
// endOverVideo: the last clip keeps running under the end card (no plain background)
const overVideo = !!spec.endOverVideo, n = spec.scenes.length;
const lens = spec.scenes.map((s, i) => (i < n - 1 ? starts[i + 1] - starts[i] + F : (overVideo ? total - starts[i] + .1 : endStart - starts[i] + F)));
const isImg = (s) => /.(jpe?g|png|webp)$/i.test(s.src);
spec.scenes.forEach((s, i) => {
  const src = path.join(spec.folder, s.src);
  if (isImg(s)) { args.push('-loop', '1', '-framerate', String(FPS), '-t', String(lens[i] + .2), '-i', src); return; }
  const avail = duration(src) - s.in;
  if (avail < lens[i]) console.warn(`!! clip ${i + 1} has ${avail.toFixed(1)}s, needs ${lens[i].toFixed(1)}s: holding the last frame`);
  args.push('-ss', String(s.in), '-i', src);
});
if (!overVideo) args.push('-f', 'lavfi', '-i', `color=c=0x0E1A35:s=${W}x${H}:r=${FPS}:d=${(total - endStart + .5).toFixed(2)}`);
// Photos get a slow sideways drift so they do not look frozen
const ch = spec.scenes.map((s, i) => isImg(s)
  ? `[${i}:v]scale=${Math.round(W * 1.12)}:${Math.round(H * 1.12)}:force_original_aspect_ratio=increase:flags=lanczos,crop=${W}:${H}:(in_w-${W})*(${s.cx ?? .5})+(t-${(lens[i] / 2).toFixed(2)})*14:(in_h-${H})*${s.cy ?? .5},fps=${FPS},eq=contrast=1.04:saturation=1.06,setsar=1,format=yuv420p,trim=duration=${lens[i].toFixed(3)},setpts=PTS-STARTPTS[c${i}]`
  : `[${i}:v]scale=${W}:${H}:force_original_aspect_ratio=increase:flags=lanczos,crop=${W}:${H}:(in_w-${W})*${s.cx ?? .5}:(in_h-${H})*${s.cy ?? .5},fps=${FPS},eq=contrast=1.05:saturation=1.08,unsharp=5:5:0.5,setsar=1,format=yuv420p,tpad=stop_mode=clone:stop_duration=10,trim=duration=${lens[i].toFixed(3)},setpts=PTS-STARTPTS[c${i}]`);
if (!overVideo) ch.push(`[${n}:v]format=yuv420p,setsar=1[c${n}]`);
let lastV = 'c0';
[...starts.slice(1), ...(overVideo ? [] : [endStart])].forEach((st, i) => { ch.push(`[${lastV}][c${i + 1}]xfade=transition=fade:duration=${F}:offset=${st.toFixed(3)}[x${i + 1}]`); lastV = `x${i + 1}`; });
const base = path.join(tmp, 'base.mp4');
run([...args, '-filter_complex', ch.join(';'), '-map', `[${lastV}]`, '-t', String(total), '-c:v', 'libx264', '-crf', '15', '-preset', 'medium', '-pix_fmt', 'yuv420p', base]);

// 3. Overlay
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true,
  args: ['--allow-file-access-from-files', '--hide-scrollbars', '--force-device-scale-factor=1'] });
const page = await browser.newPage();
await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(path.resolve(spec.overlay)).href, { waitUntil: 'networkidle0' });
const ov = { tag: spec.tag, scenes: spec.scenes.map((s, i) => ({ start: starts[i], label: s.label, phase: s.phase })), words, end: { ...spec.end, start: endStart }, total };
await page.evaluate(async (s) => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); window.setup(s); }, ov);
const silent = path.join(outDir, `${name}-silent.mp4`);
if (flag === '--stills') {
  for (const x of list.split(',').map(Number)) {
    await page.evaluate((v) => window.render(v), x);
    const png = path.join(tmp, 'ov.png');
    await page.screenshot({ path: png, type: 'png', omitBackground: true });
    run(['-ss', String(x), '-i', base, '-i', png, '-filter_complex', '[0][1]overlay', '-frames:v', '1', path.join(outDir, `t${x.toFixed(2)}.jpg`)]);
  }
  console.log('stills in', outDir);
} else {
  const frames = Math.round(total * FPS);
  for (let i = 0; i < frames; i++) {
    await page.evaluate((v) => window.render(v), i / FPS);
    await page.screenshot({ path: path.join(tmp, `o${String(i).padStart(4, '0')}.png`), type: 'png', omitBackground: true });
  }
  run(['-i', base, '-framerate', String(FPS), '-i', path.join(tmp, 'o%04d.png'), '-filter_complex', '[0][1]overlay=format=auto,format=yuv420p',
    '-c:v', 'libx264', '-crf', '17', '-preset', 'slow', '-movflags', '+faststart', silent]);
  // 4. Music (own style per Reel) and the final mixes
  const music = path.join(tmp, 'music.wav');
  execFileSync(process.execPath, ['scripts/make-music.mjs', music, String(total), '', spec.music || 'warm'], { stdio: 'ignore' });
  run(['-i', silent, '-i', music, '-filter_complex', '[1:a]loudnorm=I=-16:TP=-1.5[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', path.join(outDir, `${name}-music.mp4`)]);
  run(['-i', silent, '-i', music, '-i', voiceFile, '-filter_complex',
    `[2:a]aresample=44100,adelay=${Math.round(LEAD * 1000)}:all=1,highpass=f=80,acompressor=threshold=-20dB:ratio=2.5:attack=5:release=150,volume=1.5,apad[vo];[vo]asplit=2[v1][v2];`
    + `[1:a]volume=0.75[mu];[mu][v1]sidechaincompress=threshold=0.02:ratio=8:attack=30:release=500[duck];[duck][v2]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9[a]`,
    '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', path.join(outDir, `${name}-voice.mp4`)]);
  run(['-ss', String(Math.min(2.2, starts[1] || 2)), '-i', silent, '-frames:v', '1', path.join(outDir, `${name}-cover.jpg`)]);
  console.log('wrote', outDir, `${frames} frames, ${total} s`);
}
fs.rmSync(tmp, { recursive: true, force: true });
await browser.close();
