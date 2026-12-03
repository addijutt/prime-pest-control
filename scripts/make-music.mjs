// Original soft, clean background track (no licence needed: every sound is synthesised here).
// node scripts/make-music.mjs <out.wav> [seconds] [cues] [style]
//   style = warm (default: piano broken chords + melody, 80 BPM), airy (soft plucked arpeggios, brighter, 92 BPM),
//   still (slow pads and a few piano notes, 70 BPM, the calmest), glow (soft electric-piano chords on a gentle pulse, 84 BPM). Use a different style per Reel so they don't sound alike.
//   cues = comma-separated times for a soft swell into the reveal and a chime on it, e.g. "13.9:whoosh,15:bell"
// 80 BPM, 4/4: one bar = 3 s, so scene cuts placed on multiples of 3 s land on the downbeat.
// Sound (owner, 3 Dec 2026: the lo-fi version with crackle and drums irritated the ears): warm piano, soft pad,
// soft bass, smooth reverb. No noise, no crackle, no distortion, no detuned voices.
import fs from 'node:fs';

const [, , out = 'social/out/music.wav', secArg = '21.5', cueArg = '', style = 'warm'] = process.argv;
const SR = 44100, LEN = +secArg, N = Math.round(SR * LEN);
const BPM = { warm: 80, airy: 92, still: 70, glow: 84 }[style] || 80, BEAT = 60 / BPM, BAR = BEAT * 4;
const L = new Float32Array(N), R = new Float32Array(N);
const midi = (m) => 440 * 2 ** ((m - 69) / 12);
const add = (i, v, pan) => { if (i >= 0 && i < N) { L[i] += v * (1 - pan) * .5; R[i] += v * (1 + pan) * .5; } };

// Fmaj7 · Em7 · Dm7 · Cmaj7 (warm and calm)
let CHORDS = [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]];
let BASS = [41, 40, 38, 36];
if (style === 'airy') { CHORDS = [[48, 55, 62, 64], [45, 52, 55, 60], [41, 48, 52, 57], [43, 50, 55, 59]]; BASS = [36, 33, 29, 31]; } // Cadd9 · Am7 · Fmaj7 · G
if (style === 'glow') { CHORDS = [[51, 55, 58, 62], [48, 51, 55, 58], [44, 48, 51, 55], [46, 50, 53, 57]]; BASS = [39, 36, 32, 34]; } // Ebmaj7 · Cm7 · Abmaj7 · Bb
if (style === 'still') { CHORDS = [[50, 57, 61, 64], [47, 54, 57, 62], [43, 50, 54, 59], [45, 52, 57, 61]]; BASS = [38, 35, 31, 33]; } // Dmaj9 · Bm7 · Gmaj7 · A
const MELODY = [[0, 72], [2, 69], [3, 67], [4, 71], [6, 67], [8, 69], [10, 65], [11, 64], [12, 67], [14, 64]]; // beat, note (per 4 bars)

// Soft piano: harmonic partials, the higher ones fade faster, gentle 6 ms attack (no click)
function piano(start, f, amp, pan = 0, decay = 2.2) {
  const s0 = Math.round(start * SR), n = Math.round(decay * 3 * SR);
  const parts = [[1, 1, 1], [2, .35, 1.8], [3, .12, 2.6], [4, .05, 3.4]];
  for (let k = 0; k < n; k++) {
    const t = k / SR, att = Math.min(1, t / .006);
    let x = 0;
    for (const [h, a, d] of parts) if (f * h < 6000) x += a * Math.exp(-t * d / decay) * Math.sin(2 * Math.PI * f * h * t);
    const env = att * Math.exp(-t / decay);
    if (env < 1e-4 && t > .1) break;
    add(s0 + k, x * env * amp, pan);
  }
}
// Warm pad: pure sines (no detune), slow swell in and out
function pad(start, dur, notes, amp) {
  const s0 = Math.round(start * SR), n = Math.round((dur + 1.2) * SR);
  for (let k = 0; k < n; k++) {
    const t = k / SR, env = Math.min(1, t / 1.2) * (t < dur ? 1 : Math.exp(-(t - dur) * 2.2));
    let x = 0;
    notes.forEach((m, i) => { const f = midi(m); x += Math.sin(2 * Math.PI * f * t) * (i ? .7 : 1) + .15 * Math.sin(2 * Math.PI * f * 2 * t); });
    add(s0 + k, x * env * amp, 0);
  }
}
function bass(start, dur, f, amp) {
  const s0 = Math.round(start * SR), n = Math.round((dur + .6) * SR);
  for (let k = 0; k < n; k++) {
    const t = k / SR, env = Math.min(1, t / .04) * (t < dur ? Math.exp(-t * .35) : Math.exp(-dur * .35) * Math.exp(-(t - dur) * 6));
    add(s0 + k, (Math.sin(2 * Math.PI * f * t) + .2 * Math.sin(2 * Math.PI * f * 2 * t)) * env * amp, 0);
  }
}
// Soft swell into the reveal: the next chord fading in from silence (no noise)
function swell(end, len, notes, amp) {
  const s0 = Math.round((end - len) * SR), n = Math.round((len + .3) * SR);
  for (let k = 0; k < n; k++) {
    const t = k / SR, p = Math.min(1, t / len), env = t < len ? p * p * p : Math.exp(-(t - len) * 12);
    let x = 0; for (const m of notes) x += Math.sin(2 * Math.PI * midi(m + 12) * t);
    add(s0 + k, x * env * amp, 0);
  }
}

const bars = Math.ceil(LEN / BAR);
for (let b = 0; b < bars; b++) {
  const t0 = b * BAR, c = CHORDS[b % 4];
  if (style === 'airy') {
    pad(t0, BAR, c, .016);
    if (b > 0) bass(t0, BAR * .9, midi(BASS[b % 4]), .1);
    // Soft plucked eighth notes, up and down the chord, gently panned
    [0, 1, 2, 3, 2, 3, 1, 2].forEach((ni, i) => piano(t0 + i * BEAT / 2, midi(c[ni] + 12), i % 2 ? .028 : .038, Math.sin(i) * .4, .7));
    if (b % 2 === 1) piano(t0 + BEAT * 2, midi(c[3] + 24), .025, .3, 2.8); // a high glass note every second bar
  } else if (style === 'glow') {
    pad(t0, BAR, c, .014);
    if (b > 0) [0, 2.5].forEach((beat, i) => bass(t0 + beat * BEAT, BEAT * (i ? 1.3 : 2.2), midi(BASS[b % 4] - (i ? 0 : 12)), i ? .06 : .12));
    // Soft chord on beat 1 and the "and" of 2, every note slightly rolled; a light high answer on beat 4
    for (const [beat, a] of [[0, .034], [1.5, .024], [3, .02]]) c.forEach((m, i) => piano(t0 + beat * BEAT + i * .02, midi(m + 12), a, (i - 1.5) * .22, 1.1));
    if (b % 2 === 0) piano(t0 + BEAT * 3.5, midi(c[2] + 24), .022, .35, 1.6);
  } else if (style === 'still') {
    pad(t0, BAR, c, .026);
    bass(t0, BAR * .95, midi(BASS[b % 4] - 12), .1);
    [0, 2.5].forEach((beat, i) => piano(t0 + beat * BEAT, midi(c[i ? 3 : 1] + 12), .05, i ? .2 : -.2, 2.6));
  } else {
    pad(t0, BAR, c, .022);
    if (b > 0) bass(t0, BAR * .9, midi(BASS[b % 4] - 12), .14);
    // Gentle broken chord: one note per beat-and-a-half, alternating sides
    [0, 1, 2, 3, 2, 1].forEach((ni, i) => piano(t0 + i * BEAT * (4 / 6), midi(c[ni] + 12), .05, (i % 2 ? .25 : -.25), 1.8));
  }
}
// Melody from bar 2 (warm style only): clear, unhurried
if (style === 'warm') for (let p = 1; p * BAR < LEN; p += 4) for (const [beat, m] of MELODY) { const t = p * BAR + beat * BEAT; if (t < LEN - 1.5) piano(t, midi(m), .07, .1, 2.4); }
// Cues tied to the video
for (const c of cueArg.split(',').filter(Boolean)) {
  const [time, kind] = c.split(':'); const t = +time;
  if (kind === 'whoosh') swell(t + .15, 1.2, [65, 69, 72], .012);
  if (kind === 'bell') [84, 88, 91, 96].forEach((m, i) => piano(t + i * .09, midi(m), .045, (i - 1.5) * .3, 2.6));
}

// Smooth reverb (Freeverb style: damped combs + allpasses, so it does not ring like metal)
function reverb(x, delays) {
  const y = new Float32Array(N);
  for (const d of delays) {
    const D = Math.round(d * SR), buf = new Float32Array(D); let idx = 0, lp = 0;
    for (let k = 0; k < N; k++) { const o = buf[idx]; lp = o * .6 + lp * .4; buf[idx] = x[k] + lp * .8; idx = (idx + 1) % D; y[k] += o * .25; }
  }
  for (const d of [.0051, .0126, .01]) {
    const D = Math.round(d * SR), buf = new Float32Array(D); let idx = 0;
    for (let k = 0; k < N; k++) { const b = buf[idx], v = y[k]; buf[idx] = v + b * .5; y[k] = b - v * .5; idx = (idx + 1) % D; }
  }
  return y;
}
const vl = reverb(L, [.0253, .0269, .029, .0307, .0322, .0338]), vr = reverb(R, [.0258, .0274, .0295, .0312, .0327, .0343]);
const mixL = new Float32Array(N), mixR = new Float32Array(N); let peak = 0, fl = 0, fr = 0;
for (let k = 0; k < N; k++) {
  const t = k / SR, fade = Math.min(1, t / .8) * Math.min(1, (LEN - t) / 2.5);
  fl += .45 * (L[k] + vl[k] * .22 - fl); fr += .45 * (R[k] + vr[k] * .22 - fr); // gentle top-end smoothing
  mixL[k] = fl * fade; mixR[k] = fr * fade; peak = Math.max(peak, Math.abs(mixL[k]), Math.abs(mixR[k]));
}
const gain = .6 / peak; // clean normalise to about -4.5 dBFS, no clipping or saturation
const pcm = Buffer.alloc(N * 4);
for (let k = 0; k < N; k++) { pcm.writeInt16LE(Math.round(mixL[k] * gain * 32767), k * 4); pcm.writeInt16LE(Math.round(mixR[k] * gain * 32767), k * 4 + 2); }
const h = Buffer.alloc(44);
h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVE', 8); h.write('fmt ', 12); h.writeUInt32LE(16, 16);
h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22); h.writeUInt32LE(SR, 24); h.writeUInt32LE(SR * 4, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34);
h.write('data', 36); h.writeUInt32LE(pcm.length, 40);
fs.writeFileSync(out, Buffer.concat([h, pcm]));
console.log('wrote', out, `${LEN} s`);
