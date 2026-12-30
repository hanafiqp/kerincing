import { solid, gloss } from "./kit.js";
const C = { base: "#19B6E6", shade: "#0E8BB5", light: "#E2F6FF", paste: "#FFFFFF", stripe: "#FF6B9A" };
// Drawn lying flat (head on the right), then tilted up on a diagonal.
const BODY = "M6 24.5 H25 Q27.5 24.5 28.5 26 H31 Q31.5 24.5 33 24.5 H42.25 A2.75 2.75 0 0 1 45 27.25 A2.75 2.75 0 0 1 42.25 30 H33 Q31.5 30 31 29.5 H28.5 Q27.5 31 25 31 H6 A3.25 3.25 0 0 1 6 24.5 Z";
const BRISTLES = `<rect x="33" y="19" width="11" height="6" rx="1.4"/>`;
const PASTE = "M33.5 19.2 C33 16.2 35.5 15 37.2 16.2 C38.6 14.6 41.4 14.8 42.2 16.6 C44 16.6 44.6 18.4 43.6 19.2 Z";
// Line layer: a thicker handle with no neck pinch, and bristles + paste as one cream shape (less outline ink in fun).
const BODY_L = "M7 23.5 H42 A3.75 3.75 0 0 1 42 31 H7 A3.75 3.75 0 0 1 7 23.5 Z";
const HEAD_L = "M32.5 24 V18.5 C32 14.8 35 13.4 37 14.8 C38.6 13 41.8 13.2 42.7 15.3 C44.8 15.3 45.6 17.4 44.8 18.5 V24 Z";
const TILT = `transform="translate(-1 0) rotate(-35 24 24)"`;
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// Foam bubbles pop up around the head while it scrubs.
const BUBBLES = [[25.5, 8.5, 2.4], [43, 12.5, 2], [31, 4.6, 1.6]];
export default {
  name: "toothbrush", label: "Toothbrush", group: "Spa & wellness", story: "Brush scrubs, foam bubbles pop", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="foam" opacity="0"><g data-part="bubbles">${BUBBLES.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.light}" stroke="${C.base}" stroke-width="1"/>`).join("")}</g></g>
  <g data-part="brush"><g ${TILT}>
    ${solid(BODY, C, 1.4)}
    <rect class="dt" x="9" y="26.5" width="12" height="2.4" rx="1.2" fill="${C.shade}"/>
    ${BRISTLES.replace("<rect ", `<rect fill="${C.light}" `)}
    <path class="dt" d="M36 20.5 V24 M39 20.5 V24 M42 20.5 V24" fill="none" stroke="#B9DDEB" stroke-width="1" stroke-linecap="round"/>
    <path d="${PASTE}" fill="${C.paste}" stroke="#F2D5DF" stroke-width=".8"/>
    <path class="dt" d="M35.5 17.6 C37 16.8 39.5 18.2 41.5 17.4" fill="none" stroke="${C.stripe}" stroke-width="1.2" stroke-linecap="round"/>
    ${gloss(8, 25.6, 14)}</g></g>
</svg>`,
  glyph: `
  <g data-part="foam" opacity="0"><g data-part="bubbles">${BUBBLES.map(([x, y, r]) => `<path d="${disc(x, y, r)}"/>`).join("")}</g></g>
  <g data-part="brush"><g ${TILT}>
    <path d="${BODY}"/><rect class="ko dt" x="9" y="27" width="12" height="1.8" rx=".9"/>
    ${BRISTLES.replace("<rect ", '<rect class="gap" ')}${BRISTLES}
    <rect class="ko dt" x="36" y="20.5" width="1.2" height="3"/><rect class="ko dt" x="40" y="20.5" width="1.2" height="3"/>
    <path class="gap" d="${PASTE}"/><path d="${PASTE}"/></g></g>`,
  line: `
  <g data-part="foam" opacity="0"><g data-part="bubbles">${BUBBLES.map(([x, y, r]) => `<circle class="s lt" cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g></g>
  <g data-part="brush"><g ${TILT}>
    <path class="s lt" d="${HEAD_L}"/><path class="s" d="${BODY_L}"/></g></g>`,
  parts: { foam: null, bubbles: "foam", brush: null },
  motion: [
    { verb: "ring", sfx: "rustle", part: "brush", pivot: [10, 40], style: "rattle", amp: 4, tone: "none" },
    { verb: "light", glow: "foam", rays: "bubbles", hold: 700, tone: "none", delay: 150 },
  ],
  pen: { 3: [2.6, 5.6], 4: "M44.45 27.25 L4.55 27.25" },
};
