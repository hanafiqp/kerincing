import { solid, gloss } from "./kit.js";
const C = { base: "#9A5B34", shade: "#6B3A1D", light: "#F0D6C2", grip: "#3B2A22", steam: "#D9B9A3" };
// Stovetop coffee pot: wide base, narrow waist, top jug with spout; the lid is hinged by the handle.
const BOTTOM = "M16 27 H32 L34.5 40 A2 2 0 0 1 32.5 42.5 H15.5 A2 2 0 0 1 13.5 40 Z";
const TOP = "M17 25 H31 L35 11.5 H13 Z";
const SPOUT = "M33 11.5 L42 9 L35.5 17.5 Z";
const HANDLE = "M15.5 13.5 H9.5 Q7 13.5 7.4 16 L8.2 21.4 Q8.6 23.8 11 23.8 H17";
const LID = "M13 9 H35 A1.5 1.5 0 0 1 35 12 H13 A1.5 1.5 0 0 1 13 9 Z";
const wispL = (x, y, h = 7.5, a = 2) => `M${x} ${y} C${x - a} ${y - h / 3} ${x + a} ${y - h * 0.53} ${x} ${y - h}`;
const wispG = (x, y, h = 7.5, a = 2, w = 1.2) =>
  `M${x - w} ${y} C${x - a - w} ${y - h / 3} ${x + a - w} ${y - h * 0.53} ${x - w} ${y - h} A${w} ${w} 0 0 1 ${x + w} ${y - h} ` +
  `C${x + a + w} ${y - h * 0.53} ${x - a + w} ${y - h / 3} ${x + w} ${y} A${w} ${w} 0 0 1 ${x - w} ${y} Z`;
const BOTTOM_L = "M15.8 28 H32.2 L34.5 40 A2 2 0 0 1 32.5 42.5 H15.5 A2 2 0 0 1 13.5 40 Z";
// Line layer (fun): the knob is part of the lid outline, and jug, waist and base share one outline.
const LID_L = "M13 9 H22.4 A2.2 2.2 0 1 1 25.6 9 H35 A1.5 1.5 0 0 1 35 12 H13 A1.5 1.5 0 0 1 13 9 Z";
const POT_L = "M13 11.5 H35 L31 25 H30 V28 H32.2 L34.5 40 A2 2 0 0 1 32.5 42.5 H15.5 A2 2 0 0 1 13.5 40 L15.8 28 H18 V25 H17 Z";
export default {
  name: "coffee-pot", label: "Coffee pot", group: "Food & drink", story: "Lid flips up, coffee steam rises", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="steam" fill="none" stroke="${C.steam}" stroke-width="2.4" stroke-linecap="round">
    <path d="M21.5 20 C20 18 23 16.5 21.5 13.5"/><path d="M26.5 20 C25 18 28 16.5 26.5 13.5"/></g>
  <path d="${HANDLE}" fill="none" stroke="${C.grip}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
  ${solid(BOTTOM, C, 1.6)}
  <rect class="dt" x="16.5" y="33" width="15" height="1.6" rx=".8" fill="${C.light}" opacity=".5"/>
  <rect x="17" y="24" width="14" height="3.5" fill="${C.shade}"/>
  ${solid(SPOUT, C, 1.2)}
  ${solid(TOP, C, 1.2)}
  ${gloss(16, 15, 6)}
  <g data-part="lid">${solid(LID, C, 1)}<circle cx="24" cy="7" r="2.2" fill="${C.grip}"/></g>
</svg>`,
  glyph: `
  <g data-part="steam"><path d="${wispG(21.5, 20, 6.5, 1.5)}"/><path d="${wispG(26.5, 20, 6.5, 1.5)}"/></g>
  <path d="M15.5 11.8 H9.5 Q5.3 11.8 5.7 16.2 L6.5 21.6 Q7.1 25.5 11 25.5 H17 V22.1 H11 Q10.3 22.1 10.2 21.3 L9.4 15.9 Q9.3 15.2 9.6 15.2 H15.5 Z"/>
  <path d="${BOTTOM}"/>
  <rect class="ko dt" x="16.5" y="33" width="15" height="1.6" rx=".8"/>
  <rect x="18" y="24" width="12" height="4"/>
  <path d="${SPOUT}"/>
  <path class="gap" d="${TOP}"/><path d="${TOP}"/>
  <g data-part="lid"><circle cx="24" cy="7" r="2.2"/><path class="gap" d="${LID}"/><path d="${LID}"/></g>`,
  line: `
  <g data-part="steam"><path d="${wispL(21.5, 20, 6.5, 1.5)}"/><path d="${wispL(26.5, 20, 6.5, 1.5)}"/></g>
  <path d="${HANDLE}"/>
  <path class="s" d="${SPOUT}"/>
  <path class="s" d="${POT_L}"/>
  <g data-part="lid"><path class="s" d="${LID_L}"/></g>`,
  parts: { steam: null, lid: null },
  motion: [{ verb: "open", sfx: "bubble", part: "lid", hinge: [13, 10.5], angle: -22, hold: 520, reveal: "steam", revealBy: -9, material: "hard" }],
  pen: { 4: [44, 7.4] },
};
