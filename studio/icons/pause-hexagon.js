// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pause-hexagon", label: "Pause hexagon", group: "Hexagon & road signs", story: "Nut turns, bars press in", color: "#FF8F4A",
  body: "metal", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z" fill="#c16f43" transform="translate(0 1.7)"/>
    <path d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z" fill="#FF8F4A"/>
    <g data-part="mark">
    <path d="M19.14 16.98 H20.76 A1.62 1.62 0 0 1 22.38 18.6 V29.4 A1.62 1.62 0 0 1 20.76 31.02 H19.14 A1.62 1.62 0 0 1 17.52 29.4 V18.6 A1.62 1.62 0 0 1 19.14 16.98 Z" fill="#ffe6d7"/>
    <path d="M27.24 16.98 H28.86 A1.62 1.62 0 0 1 30.48 18.6 V29.4 A1.62 1.62 0 0 1 28.86 31.02 H27.24 A1.62 1.62 0 0 1 25.62 29.4 V18.6 A1.62 1.62 0 0 1 27.24 16.98 Z" fill="#ffe6d7"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z"/>
    <g data-part="mark">
    <path class="ko" d="M19.14 16.98 H20.76 A1.62 1.62 0 0 1 22.38 18.6 V29.4 A1.62 1.62 0 0 1 20.76 31.02 H19.14 A1.62 1.62 0 0 1 17.52 29.4 V18.6 A1.62 1.62 0 0 1 19.14 16.98 Z"/>
    <path class="ko" d="M27.24 16.98 H28.86 A1.62 1.62 0 0 1 30.48 18.6 V29.4 A1.62 1.62 0 0 1 28.86 31.02 H27.24 A1.62 1.62 0 0 1 25.62 29.4 V18.6 A1.62 1.62 0 0 1 27.24 16.98 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M19.14 16.98 H20.76 A1.62 1.62 0 0 1 22.38 18.6 V29.4 A1.62 1.62 0 0 1 20.76 31.02 H19.14 A1.62 1.62 0 0 1 17.52 29.4 V18.6 A1.62 1.62 0 0 1 19.14 16.98 Z"/>
    <path class="s lt" d="M27.24 16.98 H28.86 A1.62 1.62 0 0 1 30.48 18.6 V29.4 A1.62 1.62 0 0 1 28.86 31.02 H27.24 A1.62 1.62 0 0 1 25.62 29.4 V18.6 A1.62 1.62 0 0 1 27.24 16.98 Z"/>
    </g>
    </g>`,
  pen: { 0: [98.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "spin", part: "face1", pivot: [24, 24], turns: 1, duration: 700, sfx: "none" },
    { part: "mark", verb: "press", depth: 1.8, beats: 2, sfx: "pause", delay: 150 },
  ],
};
