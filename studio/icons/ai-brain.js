import { solid } from "./kit.js";
const C = { base: "#FF7DB4", shade: "#D9508B", light: "#FFE3F0", node: "#FFF3C4" };
// A brain from the front: soft folds on the left half, circuit traces with nodes on the right half.
const BRAIN = "M24 9 A6.6 6.6 0 0 0 12.6 10.6 A7 7 0 0 0 6.6 20 A7.2 7.2 0 0 0 6.4 30.6 A7.2 7.2 0 0 0 13.2 38.6 A6.8 6.8 0 0 0 24 40.6 A6.8 6.8 0 0 0 34.8 38.6 A7.2 7.2 0 0 0 41.6 30.6 A7.2 7.2 0 0 0 41.4 20 A7 7 0 0 0 35.4 10.6 A6.6 6.6 0 0 0 24 9 Z";
const FOLDS = "M17.5 17 A5 5 0 0 1 12 21.5 M12 31 A5.4 5.4 0 0 1 18 32.5";
const TRACES = "M24 18.5 H29 L32.5 16 M24 30.5 H33";
export default {
  name: "ai-brain", label: "AI brain", group: "AI & hardware", story: "Brain throbs, circuit nodes light up", color: C.base,
  body: "creature", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="brain">${solid(BRAIN, C, 1.8)}
    <g fill="none" stroke="${C.shade}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M24 9 V40.6"/><path d="${FOLDS}"/></g>
    <path d="${TRACES}" fill="none" stroke="${C.light}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="33.5" cy="16" r="3" fill="${C.light}"/><circle cx="34" cy="30.5" r="3" fill="${C.light}"/>
    <circle data-part="n1" cx="33.5" cy="16" r="3" fill="#FFC93C" opacity="0"/><circle data-part="n2" cx="34" cy="30.5" r="3" fill="#FFC93C" opacity="0"/>
    <path class="hl" d="M11.5 16 A5 5 0 0 1 15.5 11.8" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.8" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="brain"><path d="${BRAIN}"/>
    <rect class="ko" x="22.8" y="9" width="2.4" height="32"/>
    <path class="ko" d="M17.5 15.7 A1.3 1.3 0 0 1 18.8 17 A6.3 6.3 0 0 1 12 22.8 A1.3 1.3 0 0 1 12 20.2 A3.8 3.8 0 0 0 16.2 17 A1.3 1.3 0 0 1 17.5 15.7 Z"/>
    <path class="ko" d="M11.6 29.8 A6.8 6.8 0 0 1 19 31.7 A1.3 1.3 0 0 1 17 33.4 A4.2 4.2 0 0 0 12.4 32.2 A1.3 1.3 0 0 1 11.6 29.8 Z"/>
    <path class="ko" d="M24 17.3 H28.6 L32 14.9 L33.4 17 L29.4 19.8 H24 Z M24 29.3 H33 V31.7 H24 Z"/>
    <circle class="ko" cx="33.5" cy="16" r="3"/><circle class="ko" cx="34" cy="30.5" r="3"/>
    <circle data-part="n1" cx="33.5" cy="16" r="1.6" opacity="0"/><circle data-part="n2" cx="34" cy="30.5" r="1.6" opacity="0"/></g>`,
  line: `
  <g data-part="brain"><path class="s" d="${BRAIN}"/><path d="M24 9 V40.6"/><path d="${FOLDS}"/><path d="${TRACES}"/>
    <circle class="s lt" cx="33.8" cy="16" r="2.8"/><circle class="s lt" cx="34" cy="30.5" r="2.8"/>
    <circle data-part="n1" class="lit" cx="33.8" cy="16" r="2.4" opacity="0"/><circle data-part="n2" class="lit" cx="34" cy="30.5" r="2.4" opacity="0"/></g>`,
  parts: { brain: null, n1: "brain", n2: "brain" },
  motion: [
    { verb: "pop", part: "brain", scale: 1.07, beats: 2, gap: 40, tone: "beat" },
    { verb: "light", sequence: ["n1", "n2"], fill: true, hold: 450, tone: "beep", delay: 160 },
  ],
  pen: { 0: [90.2, 7.4] },
};
