import { solid, gloss } from "./kit.js";
const C = { base: "#FF7F6B", shade: "#D95A48", light: "#FFE0D9", body: "#FFD27A", bodyShade: "#E0A94A" };
// Snail, side view facing right: a round spiral shell riding on a long soft foot, the head up front with two eye stalks.
const BODY = "M5 40 C5 37.5 7.5 36 11 36 H32 C34 36 35 34.5 35 32 V22 C35 18.5 37 16.5 40 16.5 C43 16.5 44 18.5 44 22 V37 C44 39.5 42 41.5 39 41.5 H6.5 C5.5 41.5 5 41 5 40 Z";
const SHELL = "M8.5 25 A11.5 11.5 0 1 1 31.5 25 A11.5 11.5 0 1 1 8.5 25 Z";
// Spiral: grows 3.5 units per turn, from the centre out to the shell's inner edge.
const spiral = (() => {
  const pts = [];
  for (let a = 0; a <= 4.2 * Math.PI; a += Math.PI / 10) {
    const r = 1.2 + (3.5 * a) / (2 * Math.PI);
    pts.push(`${(20.3 + r * Math.cos(a)).toFixed(2)} ${(25.3 + r * Math.sin(a)).toFixed(2)}`);
  }
  return "M" + pts.join(" L");
})();
const STALK1 = "M35.8 18 L33.3 9.4 L36.3 8.6 L39 17.4 Z", STALK2 = "M40.3 17.6 L40.5 9 L43.5 9.1 L43.3 17.8 Z";
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const BALLS = disc(34.5, 8.5, 2.3) + " " + disc(42, 8.5, 2.3);
export default {
  name: "snail", label: "Snail", group: "Animals", story: "Eye stalks wiggle on a springy neck", color: C.base, accent: C.body,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="stalks"><path d="${STALK1} ${STALK2}" fill="${C.bodyShade}"/><path d="${BALLS}" fill="${C.body}"/>
    <circle cx="35" cy="8.5" r="1.1" fill="#3B2A2A"/><circle cx="42.5" cy="8.5" r="1.1" fill="#3B2A2A"/></g>
  ${solid(BODY, { base: C.body, shade: C.bodyShade }, 1.2)}
  <path class="dt" d="M38 26 Q40 27.5 42 26" fill="none" stroke="${C.bodyShade}" stroke-width="1.6" stroke-linecap="round"/>
  ${solid(SHELL, C, 1.2)}
  <path d="${spiral}" fill="none" stroke="${C.light}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  ${gloss(13, 17, 4)}
</svg>`,
  glyph: `
  <g data-part="stalks"><path d="${STALK1} ${STALK2}"/><path d="${BALLS}"/></g>
  <path d="${BODY}"/>
  <path class="gap" d="${SHELL}"/><path d="${SHELL}"/>
  <circle class="ko" cx="20" cy="25" r="7.5"/><circle cx="20.8" cy="25.4" r="3.8"/>`,
  line: `
  <g data-part="stalks"><path d="M37.4 17.5 L35 10.5 M41.8 17.5 L42 10.5"/><path class="s ac" d="${BALLS}"/></g>
  <path class="s ac" d="${BODY}"/>
  <path class="s" d="${SHELL}"/><path d="${spiral}"/>`,
  parts: { stalks: null },
  face: { x: 39.5, y: 24, s: 0.7 },
  motion: [{ verb: "ring", sfx: "boing", part: "stalks", pivot: [39.5, 18], style: "swing", amp: 12, cycles: 2 }],
  pen: { 2: [63.2, 7.4], 3: [25.4, 5.6] },
};
