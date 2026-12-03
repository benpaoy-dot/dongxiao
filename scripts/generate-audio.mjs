import fs from 'node:fs';
import path from 'node:path';

/**
 * Generates a 38.2s stereo 44.1kHz PCM WAV soundtrack synced to Gemini4NeonPopupBook.
 * Crafted to echo the warm tactile marimba/kalimba chords, paper whooshes,
 * crank clicks, stamp thuds, and finale swell of the reference pop-up book video.
 */
const SAMPLE_RATE = 44100;
const FPS = 30;
const TOTAL_FRAMES = 1146;
const DURATION_SEC = TOTAL_FRAMES / FPS;
const NUM_SAMPLES = Math.ceil(SAMPLE_RATE * DURATION_SEC);

const left = new Float32Array(NUM_SAMPLES);
const right = new Float32Array(NUM_SAMPLES);

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function addSample(idx, l, r) {
  if (idx >= 0 && idx < NUM_SAMPLES) {
    left[idx] += l;
    right[idx] += r;
  }
}

// Deterministic pseudo-random noise for paper foley
let seed = 1337;
function rand() {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
}

// Warm wooden marimba / kalimba pluck
function addMarimba(timeSec, freq, durSec = 0.55, amp = 0.16, pan = 0) {
  const start = Math.floor(timeSec * SAMPLE_RATE);
  const len = Math.floor(durSec * SAMPLE_RATE);
  const panL = Math.cos(((pan + 1) * Math.PI) / 4);
  const panR = Math.sin(((pan + 1) * Math.PI) / 4);
  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.005);
    const env = attack * Math.exp(-t * (5.2 / durSec));
    const overtoneEnv = attack * Math.exp(-t * 18);
    const sig =
      Math.sin(2 * Math.PI * freq * t) * 0.78 +
      Math.sin(2 * Math.PI * freq * 3.98 * t) * 0.18 * overtoneEnv +
      Math.sin(2 * Math.PI * freq * 2.0 * t) * 0.08 * env;
    const v = sig * env * amp;
    addSample(start + i, v * panL, v * panR);
  }
}

// Warm felt pad chord swell
function addWarmPad(timeSec, freqs, durSec = 2.4, amp = 0.055) {
  const start = Math.floor(timeSec * SAMPLE_RATE);
  const len = Math.floor(durSec * SAMPLE_RATE);
  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    const u = t / durSec;
    const env = Math.sin(Math.PI * Math.pow(u, 0.7)) * Math.min(1, t / 0.35);
    let sigL = 0;
    let sigR = 0;
    for (let k = 0; k < freqs.length; k++) {
      const f = freqs[k];
      sigL += Math.sin(2 * Math.PI * (f * 0.999) * t + k);
      sigR += Math.sin(2 * Math.PI * (f * 1.001) * t + k * 1.4);
    }
    const scale = (env * amp) / freqs.length;
    addSample(start + i, sigL * scale, sigR * scale);
  }
}

// Crisp paper flip / whoosh (filtered noise envelope)
function addPaperWhoosh(timeSec, durSec = 0.24, amp = 0.14, pan = 0, bright = 0.5) {
  const start = Math.floor(timeSec * SAMPLE_RATE);
  const len = Math.floor(durSec * SAMPLE_RATE);
  const panL = Math.cos(((pan + 1) * Math.PI) / 4);
  const panR = Math.sin(((pan + 1) * Math.PI) / 4);
  let lp = 0;
  let hpPrev = 0;
  for (let i = 0; i < len; i++) {
    const u = i / len;
    const env = Math.sin(Math.PI * u) * Math.pow(1 - u, 0.35);
    const n = rand() * 2 - 1;
    const alpha = 0.08 + bright * 0.35;
    lp += alpha * (n - lp);
    const bp = lp - hpPrev * 0.65;
    hpPrev = lp;
    const v = bp * env * amp;
    addSample(start + i, v * panL, v * panR);
  }
}

// Tactile pop / wooden click
function addPop(timeSec, pitch = 420, amp = 0.18, pan = 0) {
  const start = Math.floor(timeSec * SAMPLE_RATE);
  const len = Math.floor(0.09 * SAMPLE_RATE);
  const panL = Math.cos(((pan + 1) * Math.PI) / 4);
  const panR = Math.sin(((pan + 1) * Math.PI) / 4);
  let phase = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    const f = pitch * (0.65 + 0.85 * Math.exp(-t * 48));
    phase += (2 * Math.PI * f) / SAMPLE_RATE;
    const env = Math.exp(-t * 42);
    const v = Math.sin(phase) * env * amp;
    addSample(start + i, v * panL, v * panR);
  }
}

// Heavy stamp thud
function addThud(timeSec, amp = 0.28) {
  const start = Math.floor(timeSec * SAMPLE_RATE);
  const len = Math.floor(0.2 * SAMPLE_RATE);
  let phase = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    const f = 130 * Math.exp(-t * 22) + 46;
    phase += (2 * Math.PI * f) / SAMPLE_RATE;
    const env = Math.exp(-t * 18);
    const click = i < 400 ? (rand() * 2 - 1) * Math.exp(-t * 90) * 0.35 : 0;
    const v = (Math.sin(phase) * env + click) * amp;
    addSample(start + i, v, v);
  }
}

const f2t = (frame) => frame / FPS;

// --- SCENE 1 (0 - 108): Crank box & rejected output ---
addPaperWhoosh(f2t(10), 0.28, 0.15, 0.15, 0.6); // card slides in
for (let c = 0; c < 6; c++) {
  addPop(f2t(32 + c * 6), 240 + (c % 2) * 55, 0.14, 0.25); // mechanical crank ticks
}
addPaperWhoosh(f2t(64), 0.25, 0.15, -0.1, 0.45); // dull card ejects
addThud(f2t(82), 0.30); // red X stamp!
addPop(f2t(82), 185, 0.14, 0);

// --- SCENE 2 (108 - 258): Dialogue bubbles + 5 sheets + cover closes ---
addPaperWhoosh(f2t(108), 0.30, 0.14, 0, 0.5);
const bubbleFrames = [120, 134, 148, 162, 174];
const bubbleNotes = [329.63, 392.0, 440.0, 523.25, 587.33]; // E4 G4 A4 C5 D5
bubbleFrames.forEach((fr, idx) => {
  addPop(f2t(fr), bubbleNotes[idx], 0.16, idx % 2 === 0 ? -0.45 : 0.45);
  addMarimba(f2t(fr), bubbleNotes[idx], 0.45, 0.12, idx % 2 === 0 ? -0.4 : 0.4);
});
// 5 colored sheets sweep down
for (let i = 0; i < 5; i++) {
  addPaperWhoosh(f2t(190 + i * 7), 0.18, 0.13, -0.3 + i * 0.15, 0.7);
  addMarimba(f2t(190 + i * 7), 392 * Math.pow(2, (i * 2) / 12), 0.38, 0.09, -0.25 + i * 0.12);
}
// Navy cover closes firmly
addThud(f2t(230), 0.24);
addWarmPad(f2t(232), [261.63, 329.63, 392.0, 493.88], 2.8, 0.07);

// --- SCENE 3 (258 - 348): Pop-up book opens upright + 5 pillar cards ---
addPaperWhoosh(f2t(260), 0.48, 0.20, 0, 0.55);
const pillarNotes = [261.63, 293.66, 329.63, 392.0, 440.0];
for (let i = 0; i < 5; i++) {
  const fr = 290 + i * 9;
  addPop(f2t(fr), pillarNotes[i] * 1.5, 0.14, -0.6 + i * 0.3);
  addMarimba(f2t(fr), pillarNotes[i] * 2, 0.48, 0.12, -0.6 + i * 0.3);
}

// --- SCENE 4 (348 - 426): Diorama unfolds + lighthouse + engineer ---
addPaperWhoosh(f2t(350), 0.55, 0.18, 0, 0.65);
addWarmPad(f2t(354), [220.0, 261.63, 329.63, 392.0], 3.0, 0.075);
addMarimba(f2t(366), 523.25, 0.65, 0.13, -0.2);
addMarimba(f2t(382), 659.25, 0.65, 0.13, 0.35);
addPop(f2t(396), 540, 0.16, 0.4); // engineer pops up

// --- SCENE 5 (426 - 504): 4-panel accordion unfolds ---
for (let i = 0; i < 4; i++) {
  const fr = 432 + i * 13;
  addPaperWhoosh(f2t(fr), 0.22, 0.14, -0.45 + i * 0.3, 0.72);
  addMarimba(f2t(fr), [329.63, 392.0, 440.0, 523.25][i], 0.5, 0.12, -0.45 + i * 0.3);
}

// --- SCENE 6 (504 - 585): 4 miniature props pop up ---
for (let i = 0; i < 4; i++) {
  const fr = 512 + i * 14;
  addPop(f2t(fr), 360 + i * 75, 0.17, -0.45 + i * 0.3);
  addMarimba(f2t(fr), [392.0, 440.0, 523.25, 659.25][i], 0.55, 0.12, -0.45 + i * 0.3);
}

// --- SCENE 7 (585 - 684): 4 style headers snap + panel graphic shift ---
addWarmPad(f2t(588), [293.66, 349.23, 440.0, 523.25], 3.2, 0.07);
for (let i = 0; i < 4; i++) {
  const fr = 594 + i * 16;
  addPaperWhoosh(f2t(fr), 0.20, 0.13, -0.45 + i * 0.3, 0.8);
  addMarimba(f2t(fr), [523.25, 587.33, 659.25, 783.99][i], 0.55, 0.14, -0.45 + i * 0.3);
}

// --- SCENE 8 (684 - 786): Gramophone pops + playful melody + 5 checkmarks ---
addPop(f2t(690), 310, 0.17, -0.55);
const melody = [523.25, 659.25, 783.99, 659.25, 880.0, 783.99];
melody.forEach((note, idx) => {
  addMarimba(f2t(700 + idx * 11), note, 0.45, 0.12, -0.4 + idx * 0.15);
});
for (let i = 0; i < 5; i++) {
  const fr = 720 + i * 10;
  addPop(f2t(fr), 660 + i * 65, 0.14, -0.6 + i * 0.3);
}

// --- SCENE 9 (786 - 918): Comparison pull-back + ≠ impact ---
addWarmPad(f2t(792), [261.63, 329.63, 392.0, 523.25], 3.8, 0.075);
addThud(f2t(842), 0.28); // "顾此失彼" banner
addThud(f2t(862), 0.32); // big coral ≠ cutout!
addMarimba(f2t(862), 261.63, 0.9, 0.15, 0);
addMarimba(f2t(864), 392.0, 0.9, 0.14, 0.2);

// --- SCENE 10 (918 - 1008): Book shuts + flood of bland grey cards ---
addPaperWhoosh(f2t(922), 0.38, 0.18, 0.25, 0.5);
addThud(f2t(934), 0.22); // book closes
for (let k = 0; k < 18; k++) {
  addPaperWhoosh(
    f2t(940 + k * 3.2),
    0.16,
    0.11,
    -0.5 + (k % 7) * 0.16,
    0.55 + (k % 3) * 0.12
  );
}

// --- SCENE 11 (1008 - 1146): 5 checked cards rise + GRAND FINALE BURST ---
for (let i = 0; i < 5; i++) {
  const fr = 1014 + i * 8;
  addPop(f2t(fr), 440 + i * 60, 0.16, -0.55 + i * 0.28);
  addMarimba(f2t(fr), [392.0, 440.0, 523.25, 587.33, 659.25][i], 0.55, 0.13, -0.55 + i * 0.28);
}
// Grand pop-up book burst!
addPaperWhoosh(f2t(1058), 0.72, 0.26, 0, 0.75);
addThud(f2t(1062), 0.30);
addWarmPad(f2t(1062), [261.63, 329.63, 392.0, 523.25, 659.25], 2.8, 0.11);
addMarimba(f2t(1066), 523.25, 1.1, 0.16, -0.35);
addMarimba(f2t(1072), 659.25, 1.1, 0.16, 0);
addMarimba(f2t(1078), 783.99, 1.2, 0.16, 0.35);
addMarimba(f2t(1086), 1046.5, 1.4, 0.14, 0);

// Soft limiter + 16-bit PCM WAV export
const outDir = path.resolve(process.cwd(), 'public');
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, 'soundtrack.wav');

const dataSize = NUM_SAMPLES * 4; // 2 channels * 2 bytes
const buf = Buffer.alloc(44 + dataSize);
buf.write('RIFF', 0);
buf.writeUInt32LE(36 + dataSize, 4);
buf.write('WAVE', 8);
buf.write('fmt ', 12);
buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20); // PCM
buf.writeUInt16LE(2, 22); // stereo
buf.writeUInt32LE(SAMPLE_RATE, 24);
buf.writeUInt32LE(SAMPLE_RATE * 4, 28);
buf.writeUInt16LE(4, 32);
buf.writeUInt16LE(16, 34);
buf.write('data', 36);
buf.writeUInt32LE(dataSize, 40);

let offset = 44;
for (let i = 0; i < NUM_SAMPLES; i++) {
  // Smooth fade-out on final 0.5s
  const tailFade =
    i > NUM_SAMPLES - SAMPLE_RATE * 0.5
      ? (NUM_SAMPLES - i) / (SAMPLE_RATE * 0.5)
      : 1;
  const l = Math.tanh(left[i] * 1.15) * tailFade;
  const r = Math.tanh(right[i] * 1.15) * tailFade;
  buf.writeInt16LE(Math.round(clamp(l, -1, 1) * 32767), offset);
  buf.writeInt16LE(Math.round(clamp(r, -1, 1) * 32767), offset + 2);
  offset += 4;
}

fs.writeFileSync(outPath, buf);
console.log(`Generated ${outPath} (${(buf.length / 1024 / 1024).toFixed(2)} MB, ${DURATION_SEC.toFixed(2)}s)`);
