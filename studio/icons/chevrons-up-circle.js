// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chevrons-up-circle", label: "Chevrons up circle", group: "Basic circles", story: "Button swells, chevrons skip twice", color: "#2FC274",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#279562" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#2FC274"/>
    <g data-part="mark">
    <path d="M16.65 23.79 Q17.87 25.05 19.12 23.83 L23.43 19.65 Q24 19.09 24.57 19.65 L28.88 23.83 Q30.13 25.05 31.35 23.79 L31.35 23.79 Q32.57 22.53 31.31 21.32 L24.57 14.77 Q24 14.21 23.43 14.77 L16.69 21.32 Q15.43 22.53 16.65 23.79 Z" fill="#d1f2e0"/>
    <path d="M16.65 32.82 Q17.87 34.08 19.12 32.86 L23.43 28.68 Q24 28.12 24.57 28.68 L28.88 32.86 Q30.13 34.08 31.35 32.82 L31.35 32.82 Q32.57 31.56 31.31 30.35 L24.57 23.8 Q24 23.24 23.43 23.8 L16.69 30.35 Q15.43 31.56 16.65 32.82 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.65 23.79 Q17.87 25.05 19.12 23.83 L23.43 19.65 Q24 19.09 24.57 19.65 L28.88 23.83 Q30.13 25.05 31.35 23.79 L31.35 23.79 Q32.57 22.53 31.31 21.32 L24.57 14.77 Q24 14.21 23.43 14.77 L16.69 21.32 Q15.43 22.53 16.65 23.79 Z"/>
    <path class="ko" d="M16.65 32.82 Q17.87 34.08 19.12 32.86 L23.43 28.68 Q24 28.12 24.57 28.68 L28.88 32.86 Q30.13 34.08 31.35 32.82 L31.35 32.82 Q32.57 31.56 31.31 30.35 L24.57 23.8 Q24 23.24 23.43 23.8 L16.69 30.35 Q15.43 31.56 16.65 32.82 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M16.65 23.79 L24 16.65 L31.35 23.79 M16.65 32.82 L24 25.68 L31.35 32.82"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [0, -4], hold: 70, beats: 2, sfx: "leapup", delay: 150 },
  ],
};
