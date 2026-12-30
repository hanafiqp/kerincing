// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-left-circle", label: "Arrow left circle", group: "Basic circles", story: "Button swells, arrow darts", color: "#9B6BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#7754c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M32.61 24 Q32.61 22.25 30.86 22.25 L17.98 22.25 Q16.23 22.25 16.23 24 L16.23 24 Q16.23 25.75 17.98 25.75 L30.86 25.75 Q32.61 25.75 32.61 24 Z" fill="#e9deff"/>
    <path d="M23.16 31.35 Q24.4 30.11 23.16 28.88 L18.85 24.57 Q18.28 24 18.85 23.43 L23.16 19.12 Q24.4 17.89 23.16 16.65 L23.16 16.65 Q21.92 15.41 20.69 16.65 L13.9 23.43 Q13.34 24 13.9 24.57 L20.69 31.35 Q21.92 32.59 23.16 31.35 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M32.61 24 Q32.61 22.25 30.86 22.25 L17.98 22.25 Q16.23 22.25 16.23 24 L16.23 24 Q16.23 25.75 17.98 25.75 L30.86 25.75 Q32.61 25.75 32.61 24 Z"/>
    <path class="ko" d="M23.16 31.35 Q24.4 30.11 23.16 28.88 L18.85 24.57 Q18.28 24 18.85 23.43 L23.16 19.12 Q24.4 17.89 23.16 16.65 L23.16 16.65 Q21.92 15.41 20.69 16.65 L13.9 23.43 Q13.34 24 13.9 24.57 L20.69 31.35 Q21.92 32.59 23.16 31.35 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M32.61 24 L16.23 24 M23.16 31.35 L15.81 24 L23.16 16.65"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [-5, 0], hold: 70, sfx: "glide", delay: 150 },
  ],
};
