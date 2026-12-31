// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "play-hexagon", label: "Play hexagon", group: "Hexagon & road signs", story: "Nut turns, play pops", color: "#2FC274",
  body: "metal", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z" fill="#279562" transform="translate(0 1.7)"/>
    <path d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z" fill="#2FC274"/>
    <g data-part="mark">
    <path d="M19.14 18.06 Q19.14 16.08 20.85 17.09 L30.75 22.99 Q32.46 24 30.75 25.01 L20.85 30.91 Q19.14 31.92 19.14 29.94 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z"/>
    <g data-part="mark">
    <path class="ko" d="M19.14 18.06 Q19.14 16.08 20.85 17.09 L30.75 22.99 Q32.46 24 30.75 25.01 L20.85 30.91 Q19.14 31.92 19.14 29.94 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M19.14 18.06 Q19.14 16.08 20.85 17.09 L30.75 22.99 Q32.46 24 30.75 25.01 L20.85 30.91 Q19.14 31.92 19.14 29.94 Z"/>
    </g>
    </g>`,
  pen: { 0: [98.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "spin", part: "face1", pivot: [24, 24], turns: 1, duration: 700, sfx: "none" },
    { part: "mark", verb: "pop", scale: 1.2, sfx: "play", delay: 150 },
  ],
};
