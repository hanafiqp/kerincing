// How crowded is a line drawing? Gaps between lines that are too narrow close up at 16 px.
//   node tools/plain/crowd.mjs name1,name2     0 is open, above 0.1 is too full
import { createRequire } from "node:module";
import { all } from "../../studio/icons/index.js";
import { drawingOf } from "./simple.mjs";
import { plain } from "./all.mjs";
const sharp = createRequire(new URL("../../site/package.json", import.meta.url))("sharp"), K = 2, N = 56 * K, GAP = 3; // units
const disc = []; for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) if (x * x + y * y <= (GAP / 2 * K) ** 2) disc.push([x, y]);
const grow = (a, on) => { const b = new Uint8Array(N * N).fill(on ? 0 : 1); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (a[y * N + x] === on) for (const [u, v] of disc) { const X = x + u, Y = y + v; if (X >= 0 && Y >= 0 && X < N && Y < N) b[Y * N + X] = on; } return b; };
/** The share of the ink that is added when every gap under 3 units fills up. */
export async function crowded(drawing) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${N}" height="${N}" viewBox="-4 -4 56 56"><style>*{fill:none;stroke:#000;stroke-width:3.8;stroke-linecap:round;stroke-linejoin:round}.dot,.full{fill:#000}.dot{stroke:none}</style><rect x="-4" y="-4" width="56" height="56" style="fill:#fff;stroke:none"/>${drawing}</svg>`;
  const { data, info } = await sharp(Buffer.from(svg)).removeAlpha().raw().toBuffer({ resolveWithObject: true }), ink = new Uint8Array(N * N); let n = 0;
  for (let i = 0; i < N * N; i++) if (data[i * info.channels] < 128) { ink[i] = 1; n++; }
  const shut = grow(grow(ink, 1), 0); let more = 0; for (let i = 0; i < N * N; i++) if (shut[i] && !ink[i]) more++; return +(more / (n || 1)).toFixed(3);
}
if (process.argv[1] === new URL(import.meta.url).pathname) for (const n of process.argv[2].split(",")) { plain[n] ??= { draw: true }; console.log(n, await crowded(drawingOf(all.find((i) => i.name === n)))); }
