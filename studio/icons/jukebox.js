import { solid } from "./kit.js";
const C = { base: "#B347C7", shade: "#8A2EA0", light: "#F3D6FA", glow: "#FFC94D", vinyl: "#3B2341" };
// Arched cabinet; through the glass a record turns, below it the speaker grille.
const CAB = "M7 22 A17 17 0 0 1 41 22 V40 A3 3 0 0 1 38 43 H10 A3 3 0 0 1 7 40 Z";
const WINDOW = "M12 22 A12 12 0 0 1 36 22 V28.5 A1.5 1.5 0 0 1 34.5 30 H13.5 A1.5 1.5 0 0 1 12 28.5 Z";
const slot = (y) => `<rect class="dt" x="16.5" y="${y}" width="15" height="1.6" rx=".8" fill="${C.light}" opacity=".6"/>`;
export default {
  name: "jukebox", label: "Jukebox", group: "Leisure", story: "Record spins, the window glows", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(CAB, C, 1.6)}
  <path class="hl" d="M9.5 22 A14.5 14.5 0 0 1 13.75 11.75" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/>
  <path d="${WINDOW}" fill="${C.light}"/>
  <path data-part="windowGlow" d="${WINDOW}" fill="${C.glow}" opacity="0"/>
  <g data-part="record">
    <circle cx="24" cy="21" r="6" fill="${C.vinyl}"/>
    <path class="dt" d="M24 16.8 A4.2 4.2 0 0 1 28.2 21" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.6" stroke-linecap="round"/>
    <circle class="dt" cx="24" cy="21" r="1.4" fill="${C.glow}"/>
    <circle cx="24" cy="17.2" r="1.6" fill="${C.glow}"/></g>
  <rect x="14" y="33" width="20" height="6.5" rx="3" fill="${C.shade}"/>
  ${slot(34.2)}${slot(36.8)}
</svg>`,
  glyph: `
  <path d="${CAB}"/><path class="ko" d="${WINDOW}"/>
  <path data-part="windowGlow" d="${WINDOW}" opacity="0"/>
  <g data-part="record"><circle class="gap" cx="24" cy="21" r="6"/><circle cx="24" cy="21" r="6"/><circle class="ko" cx="24" cy="17.4" r="1.5"/></g>
  <rect class="ko" x="14" y="33" width="20" height="6.5" rx="3"/><rect class="dt" x="16.5" y="35.4" width="15" height="1.6" rx=".8"/>`,
  line: `
  <path class="s" d="${CAB}"/><path class="s lt" d="${WINDOW}"/>
  <path data-part="windowGlow" class="lit" d="M15 22 A9 9 0 0 1 33 22 V27 H15 Z" opacity="0"/>
  <g data-part="record"><circle class="s" cx="24" cy="21" r="6"/><circle class="dot" cx="24" cy="17.6" r="1"/></g>
  <rect class="s" x="14" y="33" width="20" height="6.5" rx="3"/><path class="dt" d="M17.5 36.25 H30.5"/>`,
  parts: { windowGlow: null, record: null },
  motion: [
    { verb: "spin", sfx: "music", part: "record", pivot: [24, 21], turns: 2, duration: 1400, sound: "none" },
    { verb: "light", glow: "windowGlow", hold: 1000, tone: "hum" },
  ],
  pen: { 0: [39.8, 7.4], 5: "M32.7 36.25 L15.3 36.25" },
};
