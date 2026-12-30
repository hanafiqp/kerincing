import { solid } from "./kit.js";
const C = { base: "#14B8A6", shade: "#0D877A", light: "#D5F8F3", blade: "#FFC93C", bladeShade: "#D99A1A" };
// Your finger is the key: a key whose round bow carries a fingerprint.
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const BOW = disc(24, 18, 14);
const BLADE = "M19.5 28 H28.5 V34 H32 A1.5 1.5 0 0 1 33.5 35.5 V38 A1.5 1.5 0 0 1 32 39.5 H28.5 V41.4 A2 2 0 0 1 27.8 42.9 L25.2 45 A1.9 1.9 0 0 1 22.8 45 L20.2 42.9 A2 2 0 0 1 19.5 41.4 Z";
const RIDGES = "M14.6 21 V18 A9.4 9.4 0 0 1 33.4 18 V21 M19 24 V18.4 A5 5 0 0 1 29 18.4 V24 M24 18.6 V26";
const RIDGE_FILL = "M13.4 21 V18 A10.6 10.6 0 0 1 34.6 18 V21 A1.2 1.2 0 0 1 32.2 21 V18 A8.2 8.2 0 0 0 15.8 18 V21 A1.2 1.2 0 0 1 13.4 21 Z M17.8 24 V18.4 A6.2 6.2 0 0 1 30.2 18.4 V24 A1.2 1.2 0 0 1 27.8 24 V18.4 A3.8 3.8 0 0 0 20.2 18.4 V24 A1.2 1.2 0 0 1 17.8 24 Z M22.8 18.8 A1.2 1.2 0 0 1 25.2 18.8 V26 A1.2 1.2 0 0 1 22.8 26 Z";
const BEAM = `x="12" y="8.5" width="24" height="2.6" rx="1.3"`;
export default {
  name: "passkey", label: "Passkey", group: "Access", story: "Fingerprint is read, key turns", color: C.base, accent: C.blade,
  body: "metal", size: 0.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="key">${solid(BLADE, { base: C.blade, shade: C.bladeShade }, 1.2)}${solid(BOW, C, 1.6)}
    <path d="${RIDGES}" fill="none" stroke="${C.light}" stroke-width="2.2" stroke-linecap="round"/>
    <g data-part="scan"><rect data-part="beam" ${BEAM} fill="#FFE27A" opacity="0"/></g></g>
</svg>`,
  glyph: `
  <g data-part="key"><path d="${BLADE}"/><path class="gap" d="${BOW}"/><path d="${BOW}"/><path class="ko" d="${RIDGE_FILL}"/>
    <g data-part="scan"><rect data-part="beam" class="ko" ${BEAM} opacity="0"/></g></g>`,
  line: `
  <g data-part="key"><path class="s ac" d="${BLADE}"/><path class="s" d="${BOW}"/><path d="${RIDGES}"/>
    <g data-part="scan"><rect data-part="beam" class="lit" ${BEAM} opacity="0"/></g></g>`,
  parts: { key: null, scan: "key", beam: "scan" },
  glass: { front: ["key"] },
  motion: [
    { verb: "slide", sfx: "none", part: "scan", by: [0, 15], hold: 60, material: "none" },
    { verb: "light", sfx: "beep", glow: "beam", hold: 260, tone: "none" },
    { verb: "open", sfx: "success", part: "key", hinge: [24, 24], mode: "fold", axis: "x", fold: 0.35, hold: 120, delay: 680 },
  ],
  pen: { 1: [49.4, 6.4] },
};
