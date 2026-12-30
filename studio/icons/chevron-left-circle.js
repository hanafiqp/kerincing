// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chevron-left-circle", label: "Chevron left circle", group: "Basic circles", story: "Button swells, chevron nudges", color: "#9B6BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#7754c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M27.99 31.77 Q29.21 30.52 27.96 29.3 L23.09 24.56 Q22.52 24 23.09 23.44 L27.96 18.7 Q29.21 17.48 27.99 16.23 L27.99 16.23 Q26.77 14.98 25.52 16.2 L18.07 23.44 Q17.5 24 18.07 24.56 L25.52 31.8 Q26.77 33.02 27.99 31.77 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M27.99 31.77 Q29.21 30.52 27.96 29.3 L23.09 24.56 Q22.52 24 23.09 23.44 L27.96 18.7 Q29.21 17.48 27.99 16.23 L27.99 16.23 Q26.77 14.98 25.52 16.2 L18.07 23.44 Q17.5 24 18.07 24.56 L25.52 31.8 Q26.77 33.02 27.99 31.77 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M27.99 31.77 L20.01 24 L27.99 16.23"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [-4.4, 0], hold: 70, sfx: "step", delay: 150 },
  ],
};
