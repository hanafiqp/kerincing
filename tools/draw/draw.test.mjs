// node --test tools/draw/draw.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { parse } from "./tree.mjs";
import { softMarkup } from "../../studio/variants.js";
import { edgeSlope, glassMarkup } from "../../studio/glass.js";
const sharp = createRequire(new URL("../../site/package.json", import.meta.url))("sharp");

// Pixels on the edge of a disc that are neither in nor out, per pixel of its outline.
// A plain disc has about 0.72; stairs have almost none.
async function edge(filter, px, fill) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="${px}" height="${px}"><defs>${filter}</defs><g${filter && ' filter="url(#f)"'}><circle cx="24" cy="24" r="16" fill="${fill}"/></g></svg>`;
  const d = await sharp(Buffer.from(svg)).ensureAlpha().raw().toBuffer(), full = d[(px * (px >> 1) + (px >> 1)) * 4 + 3];
  let part = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > full * 0.12 && d[i] < full * 0.88) part++;
  return part / (2 * Math.PI * 16 * (px / 48));
}
for (const [px, dpr] of [[16, 1], [24, 1], [30, 1], [37, 1], [40, 1], [42, 1], [48, 1], [50, 1], [60, 1], [24, 2], [40, 2], [96, 1], [130, 2]]) test(`rounded edges are smooth, not stairs, at ${px}px on a ${dpr}x screen`, async () => {
  const slope = edgeSlope(px, dpr), plain = await edge("", px * dpr, "#c00");
  for (const [style, f, fill] of [["solid", softMarkup("f", slope), "#c00"], ["glass", glassMarkup("f", "#22aa66", false, slope), "#0f0"]]) {
    const e = await edge(f, px * dpr, fill);
    assert.ok(e > plain * 0.5 && e < plain * 1.8, `${style}: ${e.toFixed(2)} soft pixels per pixel of outline, a plain disc has ${plain.toFixed(2)}`);
  }
});
test("the small SVG tree measures shapes like a browser", () => {
  const box = (m) => { const b = parse(m).children[0].getBBox(); return [b.x, b.y, b.width, b.height].map((v) => +v.toFixed(1)); };
  assert.deepEqual(box(`<path d="M10 24 A14 14 0 0 1 38 24 Z"/>`), [10, 10, 28, 14]);
  assert.deepEqual(box(`<g transform="translate(4 2)"><rect x="1" y="1" width="5" height="6"/></g>`), [5, 3, 5, 6]);
  assert.throws(() => parse(`<g><path d="M0 0"/>`), /never closed/);
});
