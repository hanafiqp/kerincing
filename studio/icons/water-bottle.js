import { solid, gloss } from "./kit.js";
const C = { base: "#26C6DA", shade: "#0E98AB", light: "#DDF8FB", cap: "#1F7FCC", capShade: "#155E99" };
// A plastic water bottle: screw cap, narrow neck, rounded shoulders, a wrap-around label.
// It gets a shake from its base and bubbles slosh up inside.
const CAP = "M19.5 4 H28.5 A1.5 1.5 0 0 1 30 5.5 V9.5 H18 V5.5 A1.5 1.5 0 0 1 19.5 4 Z";
const BODY = "M20 9.5 H28 V12 C28 14 33 15.5 33 20 V40 A4 4 0 0 1 29 44 H19 A4 4 0 0 1 15 40 V20 C15 15.5 20 14 20 12 Z";
const LABEL = `x="15" y="25" width="18" height="8.5"`;
const BUBBLES = [[20.5, 38.5, 1.8], [27, 20.5, 1.6]];
export default {
  name: "water-bottle", label: "Water bottle", group: "Drinks", story: "Bottle shakes, water sloshes", color: C.base, accent: C.cap,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="bottle">
    ${solid(BODY, C, 1.6)}
    <rect class="dt" x="15" y="36" width="18" height="1.6" fill="${C.shade}" opacity=".5"/>
    <rect ${LABEL} fill="${C.light}"/>
    <rect class="dt" x="19" y="28.4" width="10" height="1.8" rx=".9" fill="${C.base}"/>
    <rect class="hl" x="17.5" y="19" width="2" height="4.5" rx="1" fill="#fff" opacity=".45"/>
    <g data-part="bubbles" opacity="0">${BUBBLES.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.light}"/>`).join("")}</g>
    ${solid(CAP, { base: C.cap, shade: C.capShade }, 1)}</g>
</svg>`,
  glyph: `
  <g data-part="bottle">
    <path d="${BODY}"/>
    <rect class="ko" x="15" y="26" width="18" height="6.5"/>
    <g data-part="bubbles" opacity="0">${BUBBLES.map(([x, y, r]) => `<circle class="ko" cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>
    <path class="gap" d="${CAP}"/><path d="${CAP}"/></g>`,
  line: `
  <g data-part="bottle">
    <path class="s" d="${BODY}"/>
    <rect class="s lt" ${LABEL}/>
    <g data-part="bubbles" opacity="0">${BUBBLES.map(([x, y]) => `<circle class="s lt" cx="${x}" cy="${y}" r="1.8"/>`).join("")}</g>
    <path class="s ac" d="${CAP}"/></g>`,
  parts: { bottle: null, bubbles: "bottle" },
  motion: [
    { verb: "ring", sfx: "water", part: "bottle", pivot: [24, 44], style: "rattle", amp: 7 },
    { verb: "light", glow: "bubbles", hold: 500, tone: "none", delay: 120 },
  ],
  pen: { 0: [13.4, 6.8], 4: "M28.7 6.75 L19.3 6.75" },
};
