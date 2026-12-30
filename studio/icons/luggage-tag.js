import { solid, gloss } from "./kit.js";
const C = { base: "#D69A4E", shade: "#A8722F", light: "#F6E1C2", string: "#D9483B" };
const TOP = "M20 8 H28 Q29.6 8 30.8 9.2 L33.8 12.2 Q35 13.4 35 15 V32 H13 V15 Q13 13.4 14.2 12.2 L17.2 9.2 Q18.4 8 20 8 Z";
const STUB = "M13 32 H35 V41 A3 3 0 0 1 32 44 H16 A3 3 0 0 1 13 41 Z";
export default {
  name: "luggage-tag", label: "Luggage tag", group: "Front desk", story: "Claim stub tears off the tag", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="tag">
    <g data-part="top">${solid(TOP, C, 1.5)}
      <circle class="dt" cx="24" cy="13.5" r="3.8" fill="${C.light}"/>
      <circle cx="24" cy="13.5" r="2.4" fill="${C.shade}"/>
      <rect class="dt" x="17" y="19.5" width="14" height="2" rx="1" fill="${C.light}"/>
      <rect class="dt" x="17" y="23.5" width="10" height="2" rx="1" fill="${C.light}"/>
      <rect class="dt" x="17" y="27.5" width="12" height="2" rx="1" fill="${C.light}"/>
      <path d="M24 13.5 C19.5 10 19.5 4 24 3.5 C28.5 4 28.5 10 24 13.5" fill="none" stroke="${C.string}" stroke-width="2.2" stroke-linecap="round"/></g>
    <g data-part="stub">${solid(STUB, C, 1.5)}
      <path class="dt" d="M14.5 32.6 H33.5" stroke="${C.shade}" stroke-width="1.6" stroke-dasharray="2 2"/>
      <rect x="16" y="35.5" width="16" height="3.5" rx="1.5" fill="${C.light}"/>
      ${gloss(16, 40.8, 6)}</g></g>
</svg>`,
  glyph: `
  <g data-part="tag">
    <g data-part="top"><path d="${TOP}"/>
      <path fill-rule="evenodd" d="M24 14.6 C18.4 10.4 18.4 2.6 24 2.1 C29.6 2.6 29.6 10.4 24 14.6 Z M24 11.9 C26.6 9.8 26.6 5 24 4.5 C21.4 5 21.4 9.8 24 11.9 Z"/>
      <circle class="ko" cx="24" cy="13.5" r="2.4"/>
      <rect class="ko dt" x="17" y="19.5" width="14" height="2" rx="1"/><rect class="ko dt" x="17" y="23.5" width="10" height="2" rx="1"/><rect class="ko dt" x="17" y="27.5" width="12" height="2" rx="1"/></g>
    <g data-part="stub"><path class="gap" d="${STUB}"/><path d="${STUB}"/><rect class="ko" x="16" y="35.5" width="16" height="3.5" rx="1.5"/></g></g>`,
  line: `
  <g data-part="tag">
    <g data-part="top"><path class="s" d="${TOP}"/><circle cx="24" cy="13.5" r="2.2"/>
      <path d="M24 11.3 C20.5 8.5 20.5 4 24 3.5 C27.5 4 27.5 8.5 24 11.3"/><rect class="s lt" x="16.5" y="18.5" width="15" height="10.5" rx="3"/><path class="dt" d="M19.5 22.5 H28.5 M19.5 25.5 H26"/></g>
    <g data-part="stub"><path class="s" d="${STUB}"/><path d="M17.5 37.2 H30.5"/></g></g>`,
  parts: { tag: null, top: "tag", stub: "tag" },
  motion: [{ verb: "tear", a: "top", b: "stub", whole: "tag", hingeA: [35, 32], hingeB: [13, 32], angleA: -3, angleB: 14, driftB: [1, 3] }],
  pen: { 0: [12.8, 6.3], 5: [37.4, 5.6] },
};
