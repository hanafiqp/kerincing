const C = { base: "#F28C38", shade: "#C9651A", light: "#FFE2C2", neck: "#A8622E", hole: "#5A3420", guard: "#D9732A", string: "#FFF1DD" };
// Acoustic guitar, drawn upright and then tilted 35 degrees round the middle of the grid.
const TILT = `transform="rotate(35 24 24)"`;
const BODY = "M24 16.5 C28 16.5 31 19.5 31 23 C31 25.5 29.5 26.5 29.8 27.6 C30.2 28.6 33.5 30 33.5 34 A9.5 9.5 0 0 1 14.5 34 C14.5 30 17.8 28.6 18.2 27.6 C18.5 26.5 17 25.5 17 23 C17 19.5 20 16.5 24 16.5 Z";
const NECK = `x="21.5" y="6" width="5" height="13" rx="1"`;
const HEAD = "M21 1.5 H27 A1.8 1.8 0 0 1 28.8 3.3 V7.2 A1.8 1.8 0 0 1 27 9 H21 A1.8 1.8 0 0 1 19.2 7.2 V3.3 A1.8 1.8 0 0 1 21 1.5 Z";
const HOLE = `cx="24" cy="26.5" r="3.2"`;
const BRIDGE = `x="20" y="35.5" width="8" height="2.6" rx="1.3"`;
// Sound waves either side, from the middle of the body: [waveL, waveR], as ring() expects.
const P = (r, a) => `${(21 + r * Math.cos((a * Math.PI) / 180)).toFixed(2)} ${(28 + r * Math.sin((a * Math.PI) / 180)).toFixed(2)}`;
const arc = (kind, r, mid, s = 16) => kind === "glyph"
  ? `<path d="M${P(r + 1.1, mid - s)} A${r + 1.1} ${r + 1.1} 0 0 1 ${P(r + 1.1, mid + s)} L${P(r - 1.1, mid + s)} A${r - 1.1} ${r - 1.1} 0 0 0 ${P(r - 1.1, mid - s)} Z"/>`
  : `<path d="M${P(r, mid - s)} A${r} ${r} 0 0 1 ${P(r, mid + s)}"/>`;
const waves = (kind, paint = "") =>
  `<g data-part="waveL" opacity="0"${paint}>${arc(kind, 13, -150)}${arc(kind, 17, -150)}</g>
  <g data-part="waveR" opacity="0"${paint}>${arc(kind, 13, 20)}${arc(kind, 17, 20)}</g>`;
export default {
  name: "guitar", label: "Guitar", group: "Celebration", story: "Strum! The guitar hums and rings", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${waves("svg", ` fill="none" stroke="${C.shade}" stroke-width="2.2" stroke-linecap="round"`)}
  <g data-part="guitar"><g ${TILT}>
    <rect ${NECK} fill="${C.neck}"/>
    <path d="${HEAD}" fill="${C.neck}"/>
    <circle class="dt" cx="21.2" cy="4" r=".9" fill="${C.light}"/><circle class="dt" cx="26.8" cy="4" r=".9" fill="${C.light}"/>
    <circle class="dt" cx="21.2" cy="6.8" r=".9" fill="${C.light}"/><circle class="dt" cx="26.8" cy="6.8" r=".9" fill="${C.light}"/>
    <path class="sh" d="${BODY}" fill="${C.shade}" transform="translate(-1.2 .8)"/>
    <path d="${BODY}" fill="${C.base}"/>
    <path class="dt" d="M27 28.5 A4.5 4.5 0 0 1 28.5 32 H25 Z" fill="${C.guard}"/>
    <circle ${HOLE} fill="${C.hole}"/>
    <rect ${BRIDGE} fill="${C.neck}"/>
    <path d="M24 7 V36.5" fill="none" stroke="${C.string}" stroke-width="1.6" stroke-linecap="round"/>
    <path class="dt" d="M22.6 7 V36.5 M25.4 7 V36.5" fill="none" stroke="${C.string}" stroke-width=".8" opacity=".8"/>
    <path class="hl" d="M17.5 32 A7 7 0 0 1 19 28.5" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/></g></g>
</svg>`,
  glyph: `
  ${waves("glyph")}
  <g data-part="guitar"><g ${TILT}>
    <rect ${NECK}/><path d="${HEAD}"/>
    <circle class="ko dt" cx="21.4" cy="4.2" r="1"/><circle class="ko dt" cx="26.6" cy="4.2" r="1"/>
    <path class="gap" d="${BODY}"/><path d="${BODY}"/>
    <circle class="ko" ${HOLE}/><rect class="ko" ${BRIDGE}/>
    <rect class="ko" x="23.3" y="9" width="1.4" height="13.5"/></g></g>`,
  line: `
  ${waves("line")}
  <g data-part="guitar"><g ${TILT}>
    <rect class="s" ${NECK}/><path class="s" d="${HEAD}"/>
    <path class="s" d="${BODY}"/>
    <circle ${HOLE}/>
    <path d="M24 30.2 V35.5"/><rect class="s" ${BRIDGE}/>
    <circle class="dot dt" cx="21.4" cy="4.2" r="1"/><circle class="dot dt" cx="26.6" cy="4.2" r="1"/></g></g>`,
  parts: { waveL: null, waveR: null, guitar: null },
  motion: [{ verb: "ring", sfx: "strum", part: "guitar", pivot: [21, 30], style: "rattle", amp: 2.5, waves: ["waveL", "waveR"], tone: "bell", pitch: 330 }],
  pen: { 4: "M24 7.3 L24 17.7", 6: [20.6, 6.2], 9: "M21.3 36.8 L26.7 36.8" },
};
