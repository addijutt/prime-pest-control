// Short silent loop of real job footage for a page's intro (shown by JobVideo.tsx via `introVideo` on a guide).
// node scripts/make-job-loop.mjs <name> "<clip>|<in>|<dur>" "<clip>|<in>|<dur>" ...  [--poster <seconds>]
//   Clips are read from Desktop/PPC/job-data (or JOB_DATA). Each is cropped to 4:5 (480 x 600), joined with 0.4 s fades,
//   no sound, H.264 with faststart (CRF env, default 27; raise to 30 for fine detail like netting). Writes public/assets/video/<name>.mp4 and <name>-poster.jpg (frame at --poster, default 1 s).
// Rules (owner): no technician faces, no fogging, nothing gross at the top of a page, clips in the order of the page text.
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const req = createRequire(path.resolve('social/package.json'));
const ffmpeg = req('ffmpeg-static');
const args = process.argv.slice(2);
const pi = args.indexOf('--poster');
const posterAt = pi >= 0 ? +args.splice(pi, 2)[1] : 1;
const [name, ...clips] = args;
if (!name || clips.length < 2) throw new Error('usage: make-job-loop.mjs <name> "<clip>|<in>|<dur>" ... (2 or more clips)');

const DIR = process.env.JOB_DATA || path.join(os.homedir(), 'Desktop', 'PPC', 'job-data');
const OUT = path.resolve('public/assets/video');
fs.mkdirSync(OUT, { recursive: true });
const FADE = 0.4;
const V = 'scale=480:-2,crop=480:600,fps=30,format=yuv420p,setsar=1';

const inputs = [];
const parts = clips.map((c, i) => {
  const [file, start, dur] = c.split('|');
  inputs.push('-ss', start, '-t', dur, '-i', path.join(DIR, file));
  return { i, dur: +dur };
});
let filter = parts.map((p) => `[${p.i}:v]${V}[c${p.i}]`).join(';');
let last = 'c0';
let offset = 0;
parts.slice(1).forEach((p, k) => {
  offset += parts[k].dur - FADE;
  const out = k === parts.length - 2 ? 'v' : `x${k}`;
  filter += `;[${last}][c${p.i}]xfade=transition=fade:duration=${FADE}:offset=${offset.toFixed(2)}${out === 'v' ? ',format=yuv420p' : ''}[${out}]`;
  last = out;
});

const mp4 = path.join(OUT, `${name}.mp4`);
execFileSync(ffmpeg, ['-y', '-hide_banner', '-loglevel', 'error', ...inputs, '-filter_complex', filter, '-map', '[v]', '-an',
  '-c:v', 'libx264', '-preset', 'slow', '-crf', process.env.CRF || '27', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', mp4], { stdio: 'inherit' });
execFileSync(ffmpeg, ['-y', '-hide_banner', '-loglevel', 'error', '-ss', String(posterAt), '-i', mp4, '-frames:v', '1', '-q:v', '3',
  path.join(OUT, `${name}-poster.jpg`)], { stdio: 'inherit' });
const total = parts.reduce((s, p) => s + p.dur, 0) - FADE * (parts.length - 1);
console.log(`wrote ${path.relative(process.cwd(), mp4)} ${(fs.statSync(mp4).size / 1e6).toFixed(2)} MB, ${total.toFixed(1)} s`);
