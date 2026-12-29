// Makes studio/samples/lion.js, the lion's roar, from a recording of a real lion.
//   "Lion loud.mp3" by Bidone, https://freesound.org/s/69570/, CC0 (public domain)
//   afconvert -f WAVE -d LEI16 69570.mp3 69570.wav
//   node tools/sound/lion.mjs 69570.wav [check.wav]     check.wav: the packed sound, to listen to
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { moved, stepAfter, unpack } from "../../studio/sample.js";

const R = 44100, RATE = 22050;
const [from, check] = process.argv.slice(2);
if (!from) throw new Error("usage: node tools/sound/lion.mjs 69570.wav [check.wav]");

// Read the wav: 16 bit, 44.1 kHz; only the first channel if there are two.
const file = readFileSync(from);
let o = 12, channels = 0;
while (file.toString("latin1", o, o + 4) !== "data") {
  if (file.toString("latin1", o, o + 4) === "fmt ") {
    channels = file.readUInt16LE(o + 10);
    if (file.readUInt32LE(o + 12) !== R || file.readUInt16LE(o + 22) !== 16) throw new Error("want a 16 bit wav at 44100 Hz");
  }
  o += 8 + file.readUInt32LE(o + 4);
}
const count = Math.floor(Math.min(file.readUInt32LE(o + 4), file.length - o - 8) / 2 / channels);
const lion = Float32Array.from({ length: count }, (_, i) => file.readInt16LE(o + 8 + i * 2 * channels) / 32768);

const biquad = (x, b0, b1, b2, a0, a1, a2) => { let p = 0, q = 0, r = 0, s = 0; return x.map((v) => { const y = (b0 * v + b1 * p + b2 * q - a1 * r - a2 * s) / a0; q = p; p = v; s = r; r = y; return y; }); };
const high = (x, f, Q = 0.7) => { const w = (2 * Math.PI * f) / R, c = Math.cos(w), al = Math.sin(w) / 2 / Q; return biquad(x, (1 + c) / 2, -(1 + c), (1 + c) / 2, 1 + al, -2 * c, 1 - al); };
const shelf = (x, f, dB) => { const A = 10 ** (dB / 40), w = (2 * Math.PI * f) / R, c = Math.cos(w), al = (Math.sin(w) / 2) * Math.SQRT2, k = 2 * Math.sqrt(A) * al; return biquad(x, A * (A + 1 + (A - 1) * c + k), -2 * A * (A - 1 + (A + 1) * c), A * (A + 1 + (A - 1) * c - k), A + 1 - (A - 1) * c + k, 2 * (A - 1 - (A + 1) * c), A + 1 - (A - 1) * c - k); };
const norm = (x, p = 0.9) => { const m = x.reduce((a, v) => Math.max(a, Math.abs(v)), 0); return x.map((v) => (v / m) * p); };
const cut = (a, b, speed) => { const n = Math.floor(((b - a) * R) / speed), out = new Float32Array(n), st = a * R; for (let i = 0; i < n; i++) { const p = st + i * speed, k = Math.floor(p); out[i] = lion[k] + (lion[k + 1] - lion[k]) * (p - k); } return out; };
const fade = (x, i = 0.03, e = 0.18) => x.map((v, k) => v * Math.min(1, k / (i * R), (x.length - k) / (e * R)));
// The low rumble out, the voice forward, and a soft drive whose overtones small speakers can play.
const bright = (x, drive, up) => norm(shelf(norm(shelf(high(high(x, 85), 85), 520, up)).map((v) => Math.tanh(v * drive)), 2600, 4));
const mix = (n, ...ls) => { const out = new Float32Array(Math.ceil(n * R)); for (const [x, at, g] of ls) x.forEach((v, i) => { const k = Math.round(at * R) + i; if (k < out.length) out[k] += v * g; }); return norm(out); };
const hall = (x, tail) => { const out = new Float32Array(x.length + tail * R); out.set(x); for (const [ms, g] of [[23, 0.22], [41, -0.18], [67, 0.16], [97, 0.13], [139, -0.1], [193, 0.08], [271, 0.06], [373, -0.045], [521, 0.03]]) x.forEach((v, i) => { const k = i + Math.round((ms * R) / 1000); if (k < out.length) out[k] += v * g; }); return norm(out); };

// One roar slowed down a little, a second one slower still underneath it, and a big hall around both.
const whole = fade(hall(mix(1.75, [fade(bright(cut(19.9, 21.45, 0.88), 2.6, 13)), 0, 1], [fade(bright(cut(23.4, 24.7, 0.78), 2.4, 12), 0.12), 0.06, 0.6]), 0.7), 0.03, 0.5);
// The near silence before and after is cut: it must sound the moment it is pressed.
const heard = (from, by, level) => { let k = from; while (Math.abs(whole[k]) < level) k += by; return k; };
const roar = fade(whole.slice(heard(0, 1, 0.12) - 0.012 * R, heard(whole.length - 1, -1, 0.02)), 0.01, 0.12);

// To the lower rate: what that rate cannot hold is taken out first, or it would fold back as grit.
const M = 160, fc = (RATE * 0.46) / R, taps = Float64Array.from({ length: 2 * M + 1 }, (_, n) => { const i = n - M; return (i ? Math.sin(2 * Math.PI * fc * i) / (Math.PI * i) : 2 * fc) * (0.5 + 0.5 * Math.cos((Math.PI * i) / (M + 1))); });
const small = new Float32Array(Math.floor((roar.length * RATE) / R / 2) * 2);
for (let k = 0; k < small.length; k++) {
  const p = Math.round((k * R) / RATE);
  for (let i = -M; i <= M; i++) small[k] += (roar[p + i] ?? 0) * taps[i + M];
}

// Pack: keep the 16 best ways so far, and in the end take the one that strays least. Straying up
// and down quickly counts more, because that is the hiss one hears; slow straying hides under the roar.
let ways = [{ at: 0, i: 0, off: 0, cost: 0 }];
for (const v of small) {
  const best = new Map();
  for (const w of ways) for (let code = 0; code < 16; code++) {
    const at = moved(w.at, w.i, code), i = stepAfter(w.i, code), off = at - v * 32768, cost = w.cost + (off - 0.8 * w.off) ** 2, key = `${at},${i}`;
    if (!(best.get(key)?.cost <= cost)) best.set(key, { at, i, off, cost, code, before: w });
  }
  ways = [...best.values()].sort((a, b) => a.cost - b.cost).slice(0, 16);
}
const bytes = Buffer.alloc(small.length / 2);
for (let k = small.length - 1, w = ways[0]; k >= 0; k--, w = w.before) bytes[k >> 1] |= w.code << (k & 1 ? 4 : 0);
const sample = { rate: RATE, data: bytes.toString("base64") }, back = unpack(sample);

const power = (x) => x.reduce((a, v) => a + v * v, 0), hiss = (x) => power([1, 2, 3].reduce((y) => high(y, (4000 * R) / RATE), x)), off = small.map((v, i) => v - back[i]);
const dB = (a, b) => `${(10 * Math.log10(a / b)).toFixed(1)} dB`;
console.log(`${(small.length / RATE).toFixed(2)} s, ${bytes.length} bytes; packing noise ${dB(power(off), power(small))}, above 4 kHz ${dB(hiss(off), hiss(small))}`);

mkdirSync(new URL("../../studio/samples/", import.meta.url), { recursive: true });
writeFileSync(fileURLToPath(new URL("../../studio/samples/lion.js", import.meta.url)), `// A real lion, made bigger. Made by tools/sound/lion.mjs, which says how; do not edit.
// Source: "Lion loud.mp3" by Bidone, https://freesound.org/s/69570/, CC0 (public domain): free to use and sell, no credit needed.
export const lionRoar = { rate: ${RATE}, data: "${sample.data}" };
`);
if (check) {
  const b = Buffer.alloc(44 + back.length * 2);
  b.write("RIFF", 0); b.writeUInt32LE(36 + back.length * 2, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(RATE, 24); b.writeUInt32LE(RATE * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(back.length * 2, 40);
  back.forEach((v, i) => b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, v)) * 32767), 44 + i * 2));
  writeFileSync(check, b);
}
