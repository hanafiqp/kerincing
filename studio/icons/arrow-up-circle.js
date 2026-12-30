// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-up-circle", label: "Arrow up circle", group: "Basic circles", story: "Button swells, arrow darts", color: "#2FC274",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#279562" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#2FC274"/>
    <g data-part="mark">
    <path d="M24 32.61 Q25.75 32.61 25.75 30.86 L25.75 17.98 Q25.75 16.23 24 16.23 L24 16.23 Q22.25 16.23 22.25 17.98 L22.25 30.86 Q22.25 32.61 24 32.61 Z" fill="#d1f2e0"/>
    <path d="M16.65 23.16 Q17.89 24.4 19.12 23.16 L23.43 18.85 Q24 18.28 24.57 18.85 L28.88 23.16 Q30.11 24.4 31.35 23.16 L31.35 23.16 Q32.59 21.92 31.35 20.69 L24.57 13.9 Q24 13.34 23.43 13.9 L16.65 20.69 Q15.41 21.92 16.65 23.16 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 32.61 Q25.75 32.61 25.75 30.86 L25.75 17.98 Q25.75 16.23 24 16.23 L24 16.23 Q22.25 16.23 22.25 17.98 L22.25 30.86 Q22.25 32.61 24 32.61 Z"/>
    <path class="ko" d="M16.65 23.16 Q17.89 24.4 19.12 23.16 L23.43 18.85 Q24 18.28 24.57 18.85 L28.88 23.16 Q30.11 24.4 31.35 23.16 L31.35 23.16 Q32.59 21.92 31.35 20.69 L24.57 13.9 Q24 13.34 23.43 13.9 L16.65 20.69 Q15.41 21.92 16.65 23.16 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M24 32.61 L24 16.23 M16.65 23.16 L24 15.81 L31.35 23.16"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [0, -5], hold: 70, sfx: "rise", delay: 150 },
  ],
};
