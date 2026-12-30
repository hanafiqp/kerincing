import { solid } from "./kit.js";
const C = { base: "#FF9F1C", shade: "#D97B00", light: "#FFEBC7" };
// Referee whistle side view: a round air chamber with a flat mouthpiece running to the right,
// the sound slot on top where they meet, a pea window on the chamber.
const BODY = "M19 16 H40.5 A2.5 2.5 0 0 1 43 18.5 V22.5 A2.5 2.5 0 0 1 40.5 25 H30.62 A12 12 0 1 1 19 16 Z";
const SLOT = "M23 16 H28.5 V19.5 H23 Z";
const PEA = "M14 28 A5 5 0 1 0 24 28 A5 5 0 1 0 14 28 Z";
const RAYS_L = "M20.5 12 L18 8.5 M25.8 11.5 V7";
const RAYS_R = "M31 12 L33.5 8.5";
export default {
  name: "whistle", label: "Whistle", group: "Sports", story: "Whistle trills twice: tweet, tweet", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="waveL" opacity="0"><path d="${RAYS_L}" stroke="${C.shade}" stroke-width="2.2" stroke-linecap="round"/></g>
  <g data-part="waveR" opacity="0"><path d="${RAYS_R}" stroke="${C.shade}" stroke-width="2.2" stroke-linecap="round"/></g>
  <g data-part="whistle">
    ${solid(BODY, C, 1.6)}
    <path d="${SLOT}" fill="${C.shade}"/>
    <path d="${PEA}" fill="${C.light}"/>
    <path class="hl" d="M10 26 A9 9 0 0 1 13 20.5" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="waveL" opacity="0"><path d="M19.5 12.7 L17 9.2 A1.1 1.1 0 0 1 18.9 7.9 L21.4 11.4 Z M24.7 11.5 V7 A1.1 1.1 0 0 1 26.9 7 V11.5 Z"/></g>
  <g data-part="waveR" opacity="0"><path d="M32 12.7 L34.5 9.2 A1.1 1.1 0 0 0 32.6 7.9 L30.1 11.4 Z"/></g>
  <g data-part="whistle"><path d="${BODY}"/><path class="ko" d="${SLOT}"/><path class="ko" d="${PEA}"/></g>`,
  line: `
  <g data-part="waveL" opacity="0"><path d="${RAYS_L}"/></g>
  <g data-part="waveR" opacity="0"><path d="${RAYS_R}"/></g>
  <g data-part="whistle"><path class="s" d="${BODY}"/><path d="M23.5 19.5 H28"/><path class="s lt" d="${PEA}"/></g>`,
  parts: { waveL: null, waveR: null, whistle: null },
  motion: [
    { verb: "ring", part: "whistle", pivot: [25, 26], style: "rattle", amp: 4, tone: "none" },
    { verb: "light", sfx: "whistle", glow: ["waveL", "waveR"], hold: 100 },
    { verb: "light", sfx: "whistle", glow: ["waveL", "waveR"], hold: 100, delay: 580 },
  ],
  pen: { 2: [33.8, 7.1] },
};
