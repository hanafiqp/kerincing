// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chevron-up-circle", label: "Chevron up circle", group: "Basic circles", story: "Button swells, chevron nudges", color: "#2FC274",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#279562" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#2FC274"/>
    <g data-part="mark">
    <path d="M16.23 27.99 Q17.48 29.21 18.7 27.96 L23.44 23.09 Q24 22.52 24.56 23.09 L29.3 27.96 Q30.52 29.21 31.77 27.99 L31.77 27.99 Q33.02 26.77 31.8 25.52 L24.56 18.07 Q24 17.5 23.44 18.07 L16.2 25.52 Q14.98 26.77 16.23 27.99 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.23 27.99 Q17.48 29.21 18.7 27.96 L23.44 23.09 Q24 22.52 24.56 23.09 L29.3 27.96 Q30.52 29.21 31.77 27.99 L31.77 27.99 Q33.02 26.77 31.8 25.52 L24.56 18.07 Q24 17.5 23.44 18.07 L16.2 25.52 Q14.98 26.77 16.23 27.99 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M16.23 27.99 L24 20.01 L31.77 27.99"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [0, -4.4], hold: 70, sfx: "stepup", delay: 150 },
  ],
};
