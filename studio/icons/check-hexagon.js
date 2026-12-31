// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "check-hexagon", label: "Check hexagon", group: "Hexagon & road signs", story: "Nut turns, check lands", color: "#2FC274",
  body: "metal", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z" fill="#279562" transform="translate(0 1.7)"/>
    <path d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z" fill="#2FC274"/>
    <g data-part="mark">
    <path d="M14.34 25.89 A1.75 1.75 0 0 1 16.81 23.41 L22.43 29.03 A1.75 1.75 0 0 1 19.95 31.5 Z" fill="#d1f2e0"/>
    <path d="M22.48 31.44 A1.75 1.75 0 0 1 19.9 29.08 L31.13 16.77 A1.75 1.75 0 0 1 33.72 19.13 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z"/>
    <g data-part="mark">
    <path class="ko" d="M14.34 25.89 A1.75 1.75 0 0 1 16.81 23.41 L22.43 29.03 A1.75 1.75 0 0 1 19.95 31.5 Z"/>
    <path class="ko" d="M22.48 31.44 A1.75 1.75 0 0 1 19.9 29.08 L31.13 16.77 A1.75 1.75 0 0 1 33.72 19.13 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z"/>
    <g data-part="mark">
    <path d="M15.58 24.65 L21.19 30.26 L32.42 17.95"/>
    </g>
    </g>`,
  pen: { 0: [98.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "spin", part: "face1", pivot: [24, 24], turns: 1, duration: 700, sfx: "none" },
    { verb: "pop", part: "mark", scale: 1.25, sfx: "success", delay: 150 },
  ],
};
