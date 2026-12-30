// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chevrons-down-circle", label: "Chevrons down circle", group: "Basic circles", story: "Button swells, chevrons skip twice", color: "#FF8F4A",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c16f43" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF8F4A"/>
    <g data-part="mark">
    <path d="M31.35 24.21 Q30.13 22.95 28.88 24.17 L24.57 28.35 Q24 28.91 23.43 28.35 L19.12 24.17 Q17.87 22.95 16.65 24.21 L16.65 24.21 Q15.43 25.47 16.69 26.68 L23.43 33.23 Q24 33.79 24.57 33.23 L31.31 26.68 Q32.57 25.47 31.35 24.21 Z" fill="#ffe6d7"/>
    <path d="M31.35 15.18 Q30.13 13.92 28.88 15.14 L24.57 19.32 Q24 19.88 23.43 19.32 L19.12 15.14 Q17.87 13.92 16.65 15.18 L16.65 15.18 Q15.43 16.44 16.69 17.65 L23.43 24.2 Q24 24.76 24.57 24.2 L31.31 17.65 Q32.57 16.44 31.35 15.18 Z" fill="#ffe6d7"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M31.35 24.21 Q30.13 22.95 28.88 24.17 L24.57 28.35 Q24 28.91 23.43 28.35 L19.12 24.17 Q17.87 22.95 16.65 24.21 L16.65 24.21 Q15.43 25.47 16.69 26.68 L23.43 33.23 Q24 33.79 24.57 33.23 L31.31 26.68 Q32.57 25.47 31.35 24.21 Z"/>
    <path class="ko" d="M31.35 15.18 Q30.13 13.92 28.88 15.14 L24.57 19.32 Q24 19.88 23.43 19.32 L19.12 15.14 Q17.87 13.92 16.65 15.18 L16.65 15.18 Q15.43 16.44 16.69 17.65 L23.43 24.2 Q24 24.76 24.57 24.2 L31.31 17.65 Q32.57 16.44 31.35 15.18 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M31.35 24.21 L24 31.35 L16.65 24.21 M31.35 15.18 L24 22.32 L16.65 15.18"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [0, 4], hold: 70, beats: 2, sfx: "leapdown", delay: 150 },
  ],
};
