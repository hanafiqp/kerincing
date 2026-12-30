import { solid } from "./kit.js";
const C = { base: "#3A4BB8", shade: "#26338A", light: "#D5DBFF", head: "#FFF5E8", stick: "#E7B07A", tip: "#B9814B" };
// Snare drum, head tilted toward us; the stick pivots at its grip and strikes the head.
const SHELL = "M6 25 V37 A16 4.8 0 0 0 38 37 V25 Z";
const lug = (x) => `<rect class="dt" x="${x}" y="30" width="2.6" height="6" rx="1.3" fill="${C.light}" opacity=".8"/>`;
export default {
  name: "drum", label: "Drum", group: "Leisure", story: "Stick strikes, the drum thumps", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="drum">
    ${solid(SHELL, C, 1.5)}
    <path class="dt" d="M6 35 A16 4.8 0 0 0 38 35 V37 A16 4.8 0 0 1 6 37 Z" fill="${C.shade}"/>
    ${[11, 17, 24.4, 30.4].map(lug).join("")}
    <rect class="hl" x="8.5" y="30" width="1.8" height="6" rx=".9" fill="#fff" opacity=".35"/>
    <ellipse cx="22" cy="25" rx="16" ry="4.8" fill="${C.head}"/></g>
  <g data-part="stick"><g transform="rotate(-20 43 7)">
    <path d="M26.6 5.5 H43 A1.5 1.5 0 0 1 43 8.5 H26.6 A2.2 2.2 0 1 1 26.6 5.5 Z" fill="${C.stick}"/>
    <circle class="dt" cx="25" cy="7" r="1.6" fill="${C.tip}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="drum">
    <path d="${SHELL}"/>
    ${[11, 17, 24.4, 30.4].map((x) => `<rect class="ko dt" x="${x}" y="30.5" width="2.4" height="5.5" rx="1.2"/>`).join("")}
    <ellipse cx="22" cy="25" rx="16" ry="4.8"/><ellipse class="ko" cx="22" cy="25.2" rx="13.4" ry="2.6"/></g>
  <g data-part="stick"><g transform="rotate(-20 43 7)">
    <path d="M26.6 5.5 H43 A1.5 1.5 0 0 1 43 8.5 H26.6 A2.2 2.2 0 1 1 26.6 5.5 Z"/></g></g>`,
  line: `
  <g data-part="drum">
    <path class="s" d="${SHELL}"/><path class="dt" d="M6 34 A16 4.8 0 0 0 38 34"/>
    <ellipse class="s lt" cx="22" cy="25" rx="16" ry="4.8"/></g>
  <g data-part="stick"><g transform="rotate(-20 43 7)">
    <path d="M26 7 H43.5"/><circle class="dot" cx="25" cy="7" r="1.2"/></g></g>`,
  parts: { drum: null, stick: null },
  motion: [{ verb: "press", part: "stick", hinge: [43, 7], angle: -17, material: "stapler", squash: "drum" }],
  pen: { 0: [43.4, 6.6], 2: [54.8, 6.2] },
};
