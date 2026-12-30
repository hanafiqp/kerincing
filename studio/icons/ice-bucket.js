import { solid, gloss } from "./kit.js";
const C = { base: "#7D97BA", shade: "#56708F", light: "#DCE6F2", ice: "#E6F6FF", iceShade: "#A8D3EE", bottle: "#2F6B4F", foil: "#E3B341" };
const BUCKET = "M8.5 23 H39.5 L37 40 A2.5 2.5 0 0 1 34.5 42 H13.5 A2.5 2.5 0 0 1 11 40 Z";
const RIM = "M8 20 H40 A2.25 2.25 0 0 1 40 24.5 H8 A2.25 2.25 0 0 1 8 20 Z";
const NECK = "M25 24 V16.5 C25 13.5 27 12.5 27 9.5 V5 H31 V9.5 C31 12.5 33 13.5 33 16.5 V24 Z";
const cube = (x, y, r) => `<g transform="rotate(${r} ${x + 3} ${y + 3})"><rect class="sh" x="${x}" y="${y + 1}" width="6" height="6" rx="1.6" fill="${C.iceShade}"/><rect x="${x}" y="${y}" width="6" height="6" rx="1.6" fill="${C.ice}"/></g>`;
const cubeAt = (x, y, r, cls = "") => `<rect${cls} x="${x}" y="${y}" width="6" height="6" rx="1.6" transform="rotate(${r} ${x + 3} ${y + 3})"/>`;
export default {
  name: "ice-bucket", label: "Ice bucket", group: "Food & drink", story: "Ice rattles round the bottle: clink", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g transform="rotate(16 29 24)"><path d="${NECK}" fill="${C.bottle}"/><rect class="dt" x="26.5" y="4" width="5" height="6.5" rx="1.2" fill="${C.foil}"/></g>
  <g data-part="ice">${cube(8.5, 14.5, -14)}${cube(17.5, 13, 8)}</g>
  <circle class="dt" cx="7" cy="30" r="2.2" fill="none" stroke="${C.shade}" stroke-width="1.6"/><circle class="dt" cx="41" cy="30" r="2.2" fill="none" stroke="${C.shade}" stroke-width="1.6"/>
  ${solid(BUCKET, C, 1.6)}
  <rect class="dt" x="11" y="31" width="26" height="1.6" rx=".8" fill="${C.light}" opacity=".6"/>
  ${gloss(13, 27, 7)}
  ${solid(RIM, { base: C.light, shade: C.shade }, 1.2)}
</svg>`,
  glyph: `
  <g transform="rotate(16 29 24)"><path d="${NECK}"/><rect class="ko dt" x="27" y="9.6" width="4" height="1.4"/></g>
  <g data-part="ice">${cubeAt(8.5, 14.5, -14)}${cubeAt(17.5, 13, 8)}</g>
  <circle class="dt" cx="7" cy="30" r="2.4"/><circle class="dt" cx="41" cy="30" r="2.4"/>
  <circle class="ko dt" cx="7" cy="30" r="1"/><circle class="ko dt" cx="41" cy="30" r="1"/>
  <path class="gap" d="${BUCKET}"/><path d="${BUCKET}"/>
  <rect class="ko dt" x="11.5" y="31" width="25" height="1.6" rx=".8"/>
  <path class="gap" d="${RIM}"/><path d="${RIM}"/>`,
  line: `
  <g transform="rotate(16 29 24)"><path class="s" d="${NECK}"/><path class="dt" d="M27 10.3 H31"/></g>
  <g data-part="ice">${cubeAt(8.5, 14.5, -14, ' class="s lt"')}${cubeAt(17.5, 13, 8, ' class="s lt"')}</g>
  <circle class="dt" cx="7" cy="30" r="2"/><circle class="dt" cx="41" cy="30" r="2"/>
  <path class="s" d="${BUCKET}"/>
  <path class="dt" d="M12 32 H36"/>
  <path class="s lt" d="${RIM}"/>`,
  parts: { ice: null },
  motion: [{ verb: "ring", part: "ice", pivot: [24, 22], style: "rattle", amp: 7, tone: "bell", pitch: 2637 }],
  pen: { 6: [37.4, 6.7], 8: "M40.95 22.25 L7.05 22.25" },
};
