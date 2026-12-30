import { solid } from "./kit.js";
const C = { base: "#29A9E1", shade: "#1A80B0", light: "#DDF2FC", hand: "#1F3B57" };
const RIM = "M5 24 A19 19 0 1 1 43 24 A19 19 0 1 1 5 24 Z";
// Hour marks at 12, 3, 6 and 9 (decoration).
const marks = [0, 90, 180, 270].map((a) => `<rect class="dt" x="23" y="10.5" width="2" height="3.2" rx="1" fill="${C.shade}" transform="rotate(${a} 24 24)"/>`).join("");
export default {
  name: "wall-clock", label: "Wall clock", group: "Front desk", story: "Minute hand ticks forward", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(RIM, C)}
  <circle cx="24" cy="24" r="15.5" fill="${C.light}"/>${marks}
  <path class="hl" d="M13.5 20 A11 11 0 0 1 19 13.6" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M24 24 L30.5 27.75" stroke="${C.hand}" stroke-width="3.2" stroke-linecap="round"/>
  <path data-part="minute" d="M24 24 V11.8" stroke="${C.hand}" stroke-width="2.4" stroke-linecap="round"/>
  <circle cx="24" cy="24" r="2.6" fill="${C.base}"/>
</svg>`,
  glyph: `
  <path d="${RIM}"/><circle class="ko" cx="24" cy="24" r="15.5"/>
  ${[0, 90, 180, 270].map((a) => `<rect class="dt" x="23" y="10.5" width="2" height="3.2" rx="1" transform="rotate(${a} 24 24)"/>`).join("")}
  <rect x="22.4" y="16.5" width="3.2" height="9" rx="1.6" transform="rotate(120 24 24)"/>
  <rect data-part="minute" x="22.8" y="10.8" width="2.4" height="14.4" rx="1.2"/>
  <circle cx="24" cy="24" r="2.6"/>`,
  line: `
  <path class="s" d="${RIM}"/><circle class="s lt" cx="24" cy="24" r="14.5"/><path class="dt" d="M24 12 V13.5 M36 24 H34.5 M24 36 V34.5 M12 24 H13.5"/>
  <path d="M24 24 L30 27.5"/><path data-part="minute" d="M24 24 V12.5"/><circle class="dot" cx="24" cy="24" r="2"/>`,
  parts: { minute: null },
  motion: [
    { verb: "spin", part: "minute", pivot: [24, 24], style: "tick", step: 30, steps: 4 },
  ],
  pen: { 0: [44, 7.4] },
};
