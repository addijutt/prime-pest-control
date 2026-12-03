// Original soft lo-fi background track (no licence needed: every sound is synthesised here).
// node scripts/make-music.mjs <out.wav> [seconds] [cues]
//   cues = comma-separated times for a soft whoosh into the reveal and a bell on it, e.g. "13.9:whoosh,15:bell"
// 80 BPM, 4/4: one bar = 3 s, so scene cuts placed on multiples of 3 s land on the downbeat.
import fs from 'node:fs';

const [, , out = 'social/out/music.wav', secArg = '21.5', cueArg = ''] = process.argv;
const SR = 44100, LEN = +secArg, N = Math.round(SR * LEN);
const BPM = 80, BEAT = 60 / BPM, BAR = BEAT * 4;
const L = new Float32Array(N), R = new Float32Array(N);
const midi = (m) => 440 * 2 ** ((m - 69) / 12);
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;

// Chords: Fmaj7 · Em7 · Dm7 · Cmaj7 (warm, unresolved, the usual lo-fi loop)
const CHORDS = [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]];
const BASS = [41, 40, 38, 36];
const MELODY = [[0, 72], [1.5, 69], [2.5, 67], [4, 71], [5.5, 67], [8, 69], [9.5, 65], [10.5, 64], [12, 67], [13, 64]]; // beat, note (per 4 bars)

const add = (buf, i, v) => { if (i >= 0 && i < N) buf[i] += v; };
function voice(start, dur, f, amp, { attack = .01, decay = 1.2, pan = 0, bell = 0, sustain = 0 } = {}) {
  const s0 = Math.round(start * SR), n = Math.round((dur + 1.5) * SR);
  for (let k = 0; k < n; k++) {
    const t = k / SR;
    const env = Math.min(1, t / attack) * (sustain ? (t < dur ? 1 : Math.exp(-(t - dur) * 3)) : Math.exp(-t / decay));
    if (env < 1e-4 && t > attack) break;
    const x = Math.sin(2 * Math.PI * f * t) + .25 * Math.sin(2 * Math.PI * f * 2 * t) * Math.exp(-t * 3) + bell * Math.sin(2 * Math.PI * f * 3.01 * t) * Math.exp(-t * 6);
    const v = x * env * amp;
    add(L, s0 + k, v * (1 - pan) * .5 * 2); add(R, s0 + k, v * (1 + pan) * .5 * 2);
  }
}
function pad(start, dur, notes, amp) {
  const s0 = Math.round(start * SR), n = Math.round((dur + 1) * SR);
  for (let k = 0; k < n; k++) {
    const t = k / SR, env = Math.min(1, t / .8) * (t < dur ? 1 : Math.exp(-(t - dur) * 2.5));
    let x = 0;
    for (const m of notes) { const f = midi(m + 12); x += Math.sin(2 * Math.PI * f * t) + Math.sin(2 * Math.PI * f * 1.004 * t + 1); }
    add(L, s0 + k, x * env * amp * .55); add(R, s0 + k, x * env * amp * .45);
  }
}
function kick(start, amp) {
  const s0 = Math.round(start * SR);
  for (let k = 0; k < SR * .4; k++) { const t = k / SR, f = 45 + 70 * Math.exp(-t * 30); const v = Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 9) * amp; add(L, s0 + k, v); add(R, s0 + k, v); }
}
function noiseHit(start, dur, amp, pan = 0, tone = .6) {
  const s0 = Math.round(start * SR); let lp = 0;
  for (let k = 0; k < SR * dur; k++) { const t = k / SR; lp += tone * (rnd() - lp); const v = lp * Math.exp(-t / (dur / 5)) * amp; add(L, s0 + k, v * (1 - pan)); add(R, s0 + k, v * (1 + pan)); }
}
function whoosh(end, len, amp) {
  const s0 = Math.round((end - len) * SR); let lp = 0;
  for (let k = 0; k < SR * (len + .4); k++) { const t = k / SR, p = Math.min(1, t / len); const env = t < len ? p * p : Math.exp(-(t - len) * 10); lp += (.02 + .3 * p) * (rnd() - lp); add(L, s0 + k, lp * env * amp); add(R, s0 + k, lp * env * amp * .9); }
}

const bars = Math.ceil(LEN / BAR);
for (let b = 0; b < bars; b++) {
  const t0 = b * BAR, c = CHORDS[b % 4];
  pad(t0, BAR, c, .018);
  voice(t0, BAR, midi(BASS[b % 4]), .16, { attack: .02, decay: 1.6 });
  voice(t0 + BEAT * 2.5, BAR, midi(BASS[b % 4]), .08, { attack: .02, decay: .6 });
  // Electric-piano chord stabs (slightly strummed) on 1 and the "and" of 2
  for (const [beat, a] of [[0, .05], [1.5, .035], [3, .03]]) c.forEach((m, i) => voice(t0 + beat * BEAT + i * .012, .1, midi(m), a, { decay: .9, pan: (i - 1.5) * .25, bell: .15 }));
  if (b > 0) { // drums from bar 2, so the hook opens soft
    kick(t0, .32); kick(t0 + BEAT * 2.5, .22);
    noiseHit(t0 + BEAT, .18, .07, .1, .35); noiseHit(t0 + BEAT * 3, .18, .07, .1, .35); // soft snare/rim
    for (let e = 0; e < 8; e++) noiseHit(t0 + e * BEAT / 2 + (e % 2 ? .05 : 0), .05, e % 2 ? .02 : .03, -.3, .9); // swung hats
  }
}
// Melody: soft bell piano, 4-bar phrase, from bar 2
for (let p = 1; p * BAR < LEN; p += 4) for (const [beat, m] of MELODY) { const t = p * BAR + beat * BEAT; if (t < LEN - 1) voice(t, .2, midi(m), .045, { decay: 1.1, bell: .35, pan: .2 }); }
// Vinyl crackle
for (let k = 0; k < N; k++) { const v = rnd() * .0025 + (Math.abs(rnd()) > .9993 ? rnd() * .06 : 0); L[k] += v; R[k] += v; }
// Cues tied to the video
for (const c of cueArg.split(',').filter(Boolean)) {
  const [time, kind] = c.split(':'); const t = +time;
  if (kind === 'whoosh') whoosh(t, 1.1, .12);
  if (kind === 'bell') [84, 88, 91].forEach((m, i) => voice(t + i * .06, .2, midi(m), .05, { decay: 1.8, bell: .5, pan: (i - 1) * .4 }));
}

// Simple room reverb (4 combs per side), warm low-pass, gentle limiter, fades
const verb = (x, delays) => { const y = new Float32Array(N); for (const d of delays) { const D = Math.round(d * SR), buf = new Float32Array(N); for (let k = 0; k < N; k++) { buf[k] = x[k] + (k >= D ? buf[k - D] * .72 : 0); y[k] += buf[k] * .06; } } return y; };
const vl = verb(L, [.0297, .0371, .0411, .0437]), vr = verb(R, [.0313, .0353, .0429, .0457]);
const pcm = Buffer.alloc(N * 4); let ll = 0, lr = 0;
for (let k = 0; k < N; k++) {
  const t = k / SR, fade = Math.min(1, t / .6) * Math.min(1, (LEN - t) / 2.2);
  ll += .35 * (L[k] + vl[k] - ll); lr += .35 * (R[k] + vr[k] - lr);
  const a = Math.tanh(ll * 1.6) * .72 * fade, b = Math.tanh(lr * 1.6) * .72 * fade;
  pcm.writeInt16LE(Math.round(a * 32767), k * 4); pcm.writeInt16LE(Math.round(b * 32767), k * 4 + 2);
}
const h = Buffer.alloc(44);
h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVE', 8); h.write('fmt ', 12); h.writeUInt32LE(16, 16);
h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22); h.writeUInt32LE(SR, 24); h.writeUInt32LE(SR * 4, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34);
h.write('data', 36); h.writeUInt32LE(pcm.length, 40);
fs.writeFileSync(out, Buffer.concat([h, pcm]));
console.log('wrote', out, `${LEN} s`);
