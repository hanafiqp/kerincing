// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "plus-hexagon", label: "Plus hexagon", group: "Hexagon & road signs", story: "Nut turns, plus spins in", color: "#5B7CFF",
  body: "metal", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z" fill="#4861c9" transform="translate(0 1.7)"/>
    <path d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z" fill="#5B7CFF"/>
    <g data-part="mark">
    <path d="M15.58 25.75 A1.75 1.75 0 0 1 15.58 22.25 L32.42 22.25 A1.75 1.75 0 0 1 32.42 25.75 Z" fill="#dbe2ff"/>
    <path d="M22.25 15.58 A1.75 1.75 0 0 1 25.75 15.58 L25.75 32.42 A1.75 1.75 0 0 1 22.25 32.42 Z" fill="#dbe2ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z"/>
    <g data-part="mark">
    <path class="ko" d="M15.58 25.75 A1.75 1.75 0 0 1 15.58 22.25 L32.42 22.25 A1.75 1.75 0 0 1 32.42 25.75 Z"/>
    <path class="ko" d="M22.25 15.58 A1.75 1.75 0 0 1 25.75 15.58 L25.75 32.42 A1.75 1.75 0 0 1 22.25 32.42 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z"/>
    <g data-part="mark">
    <path d="M15.58 24 L32.42 24 M24 15.58 L24 32.42"/>
    </g>
    </g>`,
  pen: { 0: [98.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "spin", part: "face1", pivot: [24, 24], turns: 1, duration: 700, sfx: "none" },
    { verb: "spin", part: "mark", pivot: [24, 24], turns: 1, duration: 520, sfx: "add", delay: 150 },
  ],
};
