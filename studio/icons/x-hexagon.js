// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "x-hexagon", label: "X hexagon", group: "Hexagon & road signs", story: "Nut turns, x shakes no", color: "#FF5263",
  body: "metal", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z" fill="#c14256" transform="translate(0 1.7)"/>
    <path d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z" fill="#FF5263"/>
    <g data-part="mark">
    <path d="M16.5 18.97 A1.75 1.75 0 0 1 18.97 16.5 L31.5 29.03 A1.75 1.75 0 0 1 29.03 31.5 Z" fill="#ffd9dd"/>
    <path d="M29.03 16.5 A1.75 1.75 0 0 1 31.5 18.97 L18.97 31.5 A1.75 1.75 0 0 1 16.5 29.03 Z" fill="#ffd9dd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.5 18.97 A1.75 1.75 0 0 1 18.97 16.5 L31.5 29.03 A1.75 1.75 0 0 1 29.03 31.5 Z"/>
    <path class="ko" d="M29.03 16.5 A1.75 1.75 0 0 1 31.5 18.97 L18.97 31.5 A1.75 1.75 0 0 1 16.5 29.03 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z"/>
    <g data-part="mark">
    <path d="M17.74 17.74 L30.26 30.26 M30.26 17.74 L17.74 30.26"/>
    </g>
    </g>`,
  pen: { 0: [98.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "spin", part: "face1", pivot: [24, 24], turns: 1, duration: 700, sfx: "none" },
    { verb: "ring", part: "mark", pivot: [24, 24], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
