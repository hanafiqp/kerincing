import { solid } from "./kit.js";
const C = { base: "#E63946", shade: "#B3222F", light: "#FFD5D8", top: "#D7DDE5", tab: "#97A3B2", fizz: "#FFE7E9" };
const BODY = "M16.5 11 H31.5 A4 4 0 0 1 35.5 15 V39 A4 4 0 0 1 31.5 43 H16.5 A4 4 0 0 1 12.5 39 V15 A4 4 0 0 1 16.5 11 Z";
const BAND = "M12.5 23 C18 20 30 26 35.5 23 V31 C30 34 18 28 12.5 31 Z";
const BODY_L = "M12.5 11 H35.5 V39 A4 4 0 0 1 31.5 43 H16.5 A4 4 0 0 1 12.5 39 Z";
export default {
  name: "soda-can", label: "Soda can", group: "Food & drink", story: "Tab pops open, fizz bubbles up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="fizz" fill="${C.fizz}"><circle cx="18.5" cy="14" r="1.8"/><circle cx="24.5" cy="12.5" r="2"/><circle cx="30" cy="14.5" r="1.6"/></g>
  ${solid(BODY, C, 1.6)}
  <path d="${BAND}" fill="${C.light}"/>
  <rect class="hl" x="15.5" y="16" width="1.8" height="22" rx=".9" fill="#fff" opacity=".35"/>
  <ellipse cx="24" cy="11" rx="11.5" ry="4" fill="${C.top}"/>
  <ellipse class="dt" cx="24" cy="11" rx="9" ry="2.6" fill="none" stroke="${C.tab}" stroke-width="1.2" opacity=".6"/>
  <g data-part="tab"><rect x="21" y="8.5" width="9.5" height="3.6" rx="1.8" fill="${C.tab}"/>
    <rect class="dt" x="26" y="9.6" width="3" height="1.4" rx=".7" fill="${C.top}"/></g>
</svg>`,
  glyph: `
  <g data-part="fizz"><circle cx="18.5" cy="14" r="1.8"/><circle cx="24.5" cy="12.5" r="2"/><circle cx="30" cy="14.5" r="1.6"/></g>
  <path class="gap" d="${BODY_L}"/><path d="${BODY_L}"/>
  <path class="ko" d="${BAND}"/>
  <ellipse class="gap" cx="24" cy="11" rx="11.5" ry="4"/><ellipse cx="24" cy="11" rx="11.5" ry="4"/>
  <g data-part="tab"><rect class="gap" x="21" y="8.5" width="9.5" height="3.6" rx="1.8"/><rect x="21" y="8.5" width="9.5" height="3.6" rx="1.8"/>
    <rect class="ko dt" x="26" y="9.6" width="3" height="1.4" rx=".7"/></g>`,
  line: `
  <g data-part="fizz"><circle class="s lt" cx="18.5" cy="14" r="1.8"/><circle class="s lt" cx="24.5" cy="12.5" r="2"/><circle class="s lt" cx="30" cy="14.5" r="1.6"/></g>
  <path class="s" d="${BODY_L}"/>
  <path class="s lt" d="${BAND}"/>
  <ellipse class="s lt" cx="24" cy="11" rx="11.5" ry="4"/>
  <g data-part="tab"><rect class="s" x="21" y="8.5" width="9.5" height="3.6" rx="1.8"/></g>`,
  parts: { fizz: null, tab: null },
  motion: [{ verb: "open", part: "tab", hinge: [23, 10.3], angle: -40, hold: 420, reveal: "fizz", revealBy: -10, material: "hard" }],
  pen: { 3: [27.8, 7.3], 4: "M13.65 26.37 L16.05 26.29 Q18.45 26.21 20.83 26.56 L25.62 27.26 Q28.48 27.68 31.38 27.76 L34.28 27.83", 5: "M34.2 10.93 L13.8 10.93", 6: "M29.2 10.3 L22.3 10.3" },
};
