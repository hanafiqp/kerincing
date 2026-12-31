// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "search-hexagon", label: "Search hexagon", group: "Hexagon & road signs", story: "Nut turns, lens looks round", color: "#46C8FF",
  body: "metal", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z" fill="#3899c9" transform="translate(0 1.7)"/>
    <path d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z" fill="#46C8FF"/>
    <g data-part="mark">
    <path d="M27.32 30.01 A1.9 1.9 0 0 1 30.01 27.32 L35.38 32.69 A1.9 1.9 0 0 1 32.69 35.38 Z" fill="#d6f3ff"/>
    <path d="M14.27 22.18 A7.9 7.9 0 1 0 30.08 22.18 A7.9 7.9 0 1 0 14.27 22.18 Z" fill="#d6f3ff"/>
    <path d="M17.59 22.18 A4.58 4.58 0 1 0 26.76 22.18 A4.58 4.58 0 1 0 17.59 22.18 Z" fill="#46C8FF"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z"/>
    <g data-part="mark">
    <path class="ko" d="M27.32 30.01 A1.9 1.9 0 0 1 30.01 27.32 L35.38 32.69 A1.9 1.9 0 0 1 32.69 35.38 Z"/>
    <path class="ko" d="M14.27 22.18 A7.9 7.9 0 1 0 30.08 22.18 A7.9 7.9 0 1 0 14.27 22.18 Z"/>
    <path d="M17.83 22.18 A4.35 4.35 0 1 0 26.52 22.18 A4.35 4.35 0 1 0 17.83 22.18 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z"/>
    <g data-part="mark">
    <path d="M27.87 27.87 L34.03 34.03"/>
    <circle class="s lt" cx="22.18" cy="22.18" r="7.9"/>
    </g>
    </g>`,
  pen: { 0: [98.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "spin", part: "face1", pivot: [24, 24], turns: 1, duration: 700, sfx: "none" },
    { verb: "slide", part: "mark", by: [-4, -3], hold: 160, sfx: "look", delay: 150 },
  ],
};
