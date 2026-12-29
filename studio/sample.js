// Recorded sounds, for the few things that cannot be made from waves and noise. They are kept
// small (4 bits a step, IMA ADPCM) and unpacked here, at once: no file to fetch, nothing to wait
// for, and the same in every browser. The recordings are in samples/; tools/sound/lion.mjs packs them.
//   sample = { rate, data }   data: base64, two steps a byte, low half first

const STEPS = [];
for (let i = 0, v = 7; i < 89; i++, v = Math.max(v + 1, Math.floor(v * 1.1))) STEPS.push(Math.min(32767, v));
const MOVE = [-1, -1, -1, -1, 2, 4, 6, 8];

// One 4-bit code moves the wave up or down, and sets how big the next move can be.
// The packer tries codes with these same two, so it hears what will be played.
export const moved = (at, i, code) => Math.max(-32768, Math.min(32767, at + ((code & 8 ? -1 : 1) * (2 * (code & 7) + 1) * STEPS[i]) / 8));
export const stepAfter = (i, code) => Math.max(0, Math.min(88, i + MOVE[code & 7]));

export const seconds = (sample) => unpack(sample).length / sample.rate;

const open = new WeakMap();
// The sound as numbers from -1 to 1. Unpacked once, then kept.
export function unpack(sample) {
  let out = open.get(sample);
  if (!out) {
    const bytes = atob(sample.data);
    out = new Float32Array(bytes.length * 2);
    for (let k = 0, at = 0, i = 0; k < out.length; k++) {
      const code = (bytes.charCodeAt(k >> 1) >> (k & 1 ? 4 : 0)) & 15;
      at = moved(at, i, code);
      i = stepAfter(i, code);
      out[k] = at / 32768;
    }
    open.set(sample, out);
  }
  return out;
}
