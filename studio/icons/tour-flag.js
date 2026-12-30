import { solid } from "./kit.js";
const C = { base: "#1FB0E8", shade: "#0F86B8", light: "#D2F1FF", pole: "#7C8798", grip: "#FFB020" };
// Guide's flag held up high: knob, thin pole, swallow-tail flag at the top, grip at the bottom.
const CLOTH = "M15.5 7 H38 C40.2 7 41.2 8.8 40 10.8 L37.4 14.5 L40 18.2 C41.2 20.2 40.2 22 38 22 H15.5 Z";
const STAR = "M25 10.6 L26.3 13.3 L29.2 13.7 L27.1 15.7 L27.6 18.6 L25 17.2 L22.4 18.6 L22.9 15.7 L20.8 13.7 L23.7 13.3 Z";
export default {
  name: "tour-flag", label: "Tour flag", group: "Concierge", story: "Guide waves the flag: follow me", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="flag">
    <rect x="12.5" y="5" width="3" height="32" rx="1.5" fill="${C.pole}"/>
    <rect x="11" y="33" width="6" height="11" rx="3" fill="${C.grip}"/>
    <circle cx="14" cy="5" r="2.6" fill="${C.grip}"/>
    <g data-part="cloth">${solid(CLOTH, C, 1.4)}<path d="${STAR}" fill="${C.light}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="flag">
    <rect x="12.5" y="5" width="3" height="32" rx="1.5"/>
    <rect x="11" y="33" width="6" height="11" rx="3"/>
    <circle cx="14" cy="5" r="2.6"/>
    <g data-part="cloth"><path class="gap" d="${CLOTH}"/><path d="${CLOTH}"/><path class="ko" d="${STAR}"/></g></g>`,
  line: `
  <g data-part="flag">
    <rect class="s" x="12.5" y="7" width="3" height="27" rx="1.5"/>
    <rect class="s" x="11" y="33" width="6" height="11" rx="3"/>
    <circle class="s" cx="14" cy="5" r="2.4"/>
    <g data-part="cloth"><path class="s" d="${CLOTH}"/><path class="s lt" d="${STAR}"/></g></g>`,
  parts: { flag: null, cloth: "flag" },
  motion: [{ verb: "ring", sfx: "whistle", part: "flag", pivot: [14, 42], style: "swing", amp: 9, cycles: 2, tone: "none", lag: { part: "cloth", pivot: [15.5, 14], amp: 12 } }],
  pen: { 0: "M14 8.3 L14 32.7", 3: [15.8, 6.2] },
};
