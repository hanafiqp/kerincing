const C = { base: "#1FB5BA", shade: "#13898D", light: "#C4F1F2", land: "#8FD96B", stand: "#7A5A3E", standShade: "#5A3F2A" };
// Land sits within 10 units of the centre, so it stays on the ball while it turns.
const LAND = [
  "M17 13.5 C19.5 11.5 24 12 25.5 14.5 C27 17 24 18 23.5 20.5 C23 23.5 19.5 25 17.5 23 C15.5 21 14.5 15.5 17 13.5 Z",
  "M27.5 22.5 C30 21 33 22.5 32.8 25.5 C32.6 28.5 30.5 30.5 28 29.8 C25.6 29.2 25 24 27.5 22.5 Z",
];
const ARC_FILL = "M17.78 2.9 A18.2 18.2 0 0 0 24 38.2 L24 35.8 A15.8 15.8 0 0 1 18.6 5.15 Z";
export default {
  name: "globe", label: "Globe", group: "Travel", story: "Globe spins on its stand", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="M18.2 4 A17 17 0 0 0 24 37" fill="none" stroke="${C.stand}" stroke-width="2.4" stroke-linecap="round"/>
  <rect x="22.5" y="36" width="3" height="5" fill="${C.stand}"/>
  <rect class="sh" x="14" y="41.5" width="20" height="3" rx="1.5" fill="${C.standShade}"/>
  <rect x="14" y="40" width="20" height="3.5" rx="1.75" fill="${C.stand}"/>
  <circle class="sh" cx="24" cy="21.5" r="13" fill="${C.shade}"/>
  <circle cx="24" cy="20" r="13" fill="${C.base}"/>
  <g class="dt" fill="none" stroke="${C.light}" stroke-opacity=".45" stroke-width="1.6">
    <path d="M11.5 16.5 Q24 19.5 36.5 16.5"/><path d="M11.5 24 Q24 27 36.5 24"/></g>
  <g data-part="land">${LAND.map((d) => `<path d="${d}" fill="${C.land}"/>`).join("")}</g>
  <path class="hl" d="M15 14 A11 11 0 0 1 20 9.6" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.2" stroke-linecap="round"/>
</svg>`,
  glyph: `
  <path d="${ARC_FILL}"/><rect x="22.5" y="36" width="3" height="5"/><rect x="14" y="40" width="20" height="3.5" rx="1.75"/>
  <circle cx="24" cy="20" r="13"/>
  <g data-part="land"><path class="ko" d="${LAND[0]}"/><path class="ko" d="${LAND[1]}" transform="translate(1 0)"/></g>`,
  line: `
  <path d="M18.2 4 A17 17 0 0 0 24 37 V40.5"/><path d="M15 41.75 H33"/>
  <circle class="s" cx="24" cy="20" r="13"/>
  <g data-part="land"><path class="s lt" d="${LAND[0]}"/><path class="s lt" d="${LAND[1]}" transform="translate(1 0)"/></g>`,
  parts: { land: null },
  motion: [{ verb: "spin", part: "land", pivot: [24, 20], turns: 1, dir: -1, duration: 1200, sound: "whoosh" }],
  pen: { 2: [70.4, 6.1] },
};
