// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chevrons-left-circle", label: "Chevrons left circle", group: "Basic circles", story: "Button swells, chevrons skip twice", color: "#9B6BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#7754c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M23.79 31.35 Q25.05 30.13 23.83 28.88 L19.65 24.57 Q19.09 24 19.65 23.43 L23.83 19.12 Q25.05 17.87 23.79 16.65 L23.79 16.65 Q22.53 15.43 21.32 16.69 L14.77 23.43 Q14.21 24 14.77 24.57 L21.32 31.31 Q22.53 32.57 23.79 31.35 Z" fill="#e9deff"/>
    <path d="M32.82 31.35 Q34.08 30.13 32.86 28.88 L28.68 24.57 Q28.12 24 28.68 23.43 L32.86 19.12 Q34.08 17.87 32.82 16.65 L32.82 16.65 Q31.56 15.43 30.35 16.69 L23.8 23.43 Q23.24 24 23.8 24.57 L30.35 31.31 Q31.56 32.57 32.82 31.35 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M23.79 31.35 Q25.05 30.13 23.83 28.88 L19.65 24.57 Q19.09 24 19.65 23.43 L23.83 19.12 Q25.05 17.87 23.79 16.65 L23.79 16.65 Q22.53 15.43 21.32 16.69 L14.77 23.43 Q14.21 24 14.77 24.57 L21.32 31.31 Q22.53 32.57 23.79 31.35 Z"/>
    <path class="ko" d="M32.82 31.35 Q34.08 30.13 32.86 28.88 L28.68 24.57 Q28.12 24 28.68 23.43 L32.86 19.12 Q34.08 17.87 32.82 16.65 L32.82 16.65 Q31.56 15.43 30.35 16.69 L23.8 23.43 Q23.24 24 23.8 24.57 L30.35 31.31 Q31.56 32.57 32.82 31.35 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M23.79 31.35 L16.65 24 L23.79 16.65 M32.82 31.35 L25.68 24 L32.82 16.65"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [-4, 0], hold: 70, beats: 2, sfx: "leap", delay: 150 },
  ],
};
