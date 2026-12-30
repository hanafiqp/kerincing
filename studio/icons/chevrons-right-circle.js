// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chevrons-right-circle", label: "Chevrons right circle", group: "Basic circles", story: "Button swells, chevrons skip twice", color: "#3F9BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#3378c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#3F9BFF"/>
    <g data-part="mark">
    <path d="M24.21 16.65 Q22.95 17.87 24.17 19.12 L28.35 23.43 Q28.91 24 28.35 24.57 L24.17 28.88 Q22.95 30.13 24.21 31.35 L24.21 31.35 Q25.47 32.57 26.68 31.31 L33.23 24.57 Q33.79 24 33.23 23.43 L26.68 16.69 Q25.47 15.43 24.21 16.65 Z" fill="#d5e9ff"/>
    <path d="M15.18 16.65 Q13.92 17.87 15.14 19.12 L19.32 23.43 Q19.88 24 19.32 24.57 L15.14 28.88 Q13.92 30.13 15.18 31.35 L15.18 31.35 Q16.44 32.57 17.65 31.31 L24.2 24.57 Q24.76 24 24.2 23.43 L17.65 16.69 Q16.44 15.43 15.18 16.65 Z" fill="#d5e9ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24.21 16.65 Q22.95 17.87 24.17 19.12 L28.35 23.43 Q28.91 24 28.35 24.57 L24.17 28.88 Q22.95 30.13 24.21 31.35 L24.21 31.35 Q25.47 32.57 26.68 31.31 L33.23 24.57 Q33.79 24 33.23 23.43 L26.68 16.69 Q25.47 15.43 24.21 16.65 Z"/>
    <path class="ko" d="M15.18 16.65 Q13.92 17.87 15.14 19.12 L19.32 23.43 Q19.88 24 19.32 24.57 L15.14 28.88 Q13.92 30.13 15.18 31.35 L15.18 31.35 Q16.44 32.57 17.65 31.31 L24.2 24.57 Q24.76 24 24.2 23.43 L17.65 16.69 Q16.44 15.43 15.18 16.65 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M24.21 16.65 L31.35 24 L24.21 31.35 M15.18 16.65 L22.32 24 L15.18 31.35"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [4, 0], hold: 70, beats: 2, sfx: "leap", delay: 150 },
  ],
};
