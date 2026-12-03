// Female (or any) English voice-over for a Reel: natural Microsoft neural voices via msedge-tts (online, only the script text is sent).
// node scripts/make-voice.mjs <lines.json> <voice> <video.mp4> <music.wav> <out.mp4>
//   lines.json = [{ "t": seconds, "text": "..." }] timed to the scenes. Voices: en-US-AvaNeural (warm American), en-GB-SoniaNeural (British).
// Each line starts at its time; the music dips under the voice (sidechain) and the mix is set to about -14 LUFS (Instagram level).
// msedge-tts and ffmpeg-static live in social/ (cd social && npm install), not in the website build.
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

const req = createRequire(path.resolve('social/package.json'));
const { MsEdgeTTS, OUTPUT_FORMAT } = req('msedge-tts');
const ffmpeg = req('ffmpeg-static');

const [, , linesFile, voice = 'en-US-AvaNeural', video, music, out] = process.argv;
if (!linesFile || !video || !music || !out) { console.error('Usage: node scripts/make-voice.mjs <lines.json> <voice> <video.mp4> <music.wav> <out.mp4>'); process.exit(1); }
const lines = JSON.parse(fs.readFileSync(linesFile, 'utf8'));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'voice-'));

const tts = new MsEdgeTTS();
await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
const files = [];
for (const [i, l] of lines.entries()) {
  const dir = path.join(tmp, String(i)); fs.mkdirSync(dir);
  const { audioFilePath: mp3 } = await tts.toFile(dir, l.text, { rate: l.rate || '+0%' });
  // Trim the silence the voice adds before and after each line, so the timing is exact
  const audioFilePath = path.join(dir, 'line.wav');
  const trim = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse';
  execFileSync(ffmpeg, ['-y', '-hide_banner', '-loglevel', 'error', '-i', mp3, '-af', trim, audioFilePath]);
  const info = spawnSync(ffmpeg, ['-hide_banner', '-i', audioFilePath], { encoding: 'utf8' }).stderr;
  const m = info.match(/Duration: (\d+):(\d+):([\d.]+)/), dur = m ? +m[1] * 3600 + +m[2] * 60 + +m[3] : 0;
  const next = lines[i + 1]?.t;
  console.log(`${l.t.toFixed(1)}s  ${dur.toFixed(2)}s  ${l.text}${next && l.t + dur > next ? `  !! runs ${(l.t + dur - next).toFixed(2)}s into the next line` : ''}`);
  files.push(audioFilePath);
}
tts.close();

const inputs = ['-i', video, '-i', music, ...files.flatMap((f) => ['-i', f])];
const delayed = lines.map((l, i) => `[${i + 2}:a]aresample=44100,adelay=${Math.round(l.t * 1000)}:all=1,volume=1.6[v${i}]`).join(';');
const filter = `${delayed};${lines.map((_, i) => `[v${i}]`).join('')}amix=inputs=${lines.length}:normalize=0,highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=120,apad[vo];`
  + `[vo]asplit=2[vo1][vo2];[1:a]volume=0.8[mu];[mu][vo1]sidechaincompress=threshold=0.02:ratio=8:attack=20:release=400[duck];`
  + `[duck][vo2]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9[a]`;
execFileSync(ffmpeg, ['-y', '-hide_banner', '-loglevel', 'error', ...inputs, '-filter_complex', filter, '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '44100', '-shortest', out], { stdio: 'inherit' });
fs.rmSync(tmp, { recursive: true, force: true });
console.log('wrote', out);
