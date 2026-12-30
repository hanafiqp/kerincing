import { solid } from "./kit.js";
const C = { base: "#1FB6E8", shade: "#188ab0" };
const P = { base: "#FFF6DF", shade: "#E3D3AA" };
const FIELD = "M9 13 H39 A5 5 0 0 1 44 18 V30 A5 5 0 0 1 39 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z";
const WORD = "M12 20.5 H23 A2.5 2.5 0 0 1 25.5 23 V25 A2.5 2.5 0 0 1 23 27.5 H12 A2.5 2.5 0 0 1 9.5 25 V23 A2.5 2.5 0 0 1 12 20.5 Z";
const BEAM = "M27 7 L35 7 M31 7 L31 41 M27 41 L35 41";
const BEAM_F = "M27 5.3 L35 5.3 A1.7 1.7 0 0 1 35 8.7 L27 8.7 A1.7 1.7 0 0 1 27 5.3 Z M32.7 7 L32.7 41 A1.7 1.7 0 0 1 29.3 41 L29.3 7 A1.7 1.7 0 0 1 32.7 7 Z M27 39.3 L35 39.3 A1.7 1.7 0 0 1 35 42.7 L27 42.7 A1.7 1.7 0 0 1 27 39.3 Z";
export default {
  name: "text-input", label: "Text input", group: "Form controls", story: "Text types itself behind the cursor", color: C.base,
  body: "ui", size: 0.8, glass: { back: ["beam"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(FIELD, C, 1.4)}
  <g data-part="word"><path d="${WORD}" fill="${P.base}"/></g>
  <g data-part="beam"><path d="${BEAM}" fill="none" stroke="${C.shade}" stroke-width="3" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <path d="${FIELD}"/>
  <g data-part="word"><path class="ko" d="${WORD}"/></g>
  <g data-part="beam"><path class="gap" d="${BEAM_F}"/><path d="${BEAM_F}"/></g>`,
  line: `
  <path class="s" d="${FIELD}"/>
  <g data-part="word"><path class="s lt" d="${WORD}"/></g>
  <g data-part="beam"><path d="${BEAM}"/></g>`,
  parts: { word: null, beam: null },
  motion: [
    { verb: "open", part: "word", hinge: [9.5, 24], mode: "fold", axis: "x", fold: 0, hold: 220, sfx: "typing", sfxAt: 340 },
    { verb: "open", part: "beam", hinge: [24, 24], angle: 0, lift: [-16.5, 0], hold: 220, sfx: "none" },
    { verb: "light", glow: "beam", blink: 2, hold: 60, delay: 900, tone: "none" },
  ],
  pen: { 0: [39.2, 7.4] },
};
