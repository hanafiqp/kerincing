// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chevron-down-circle", label: "Chevron down circle", group: "Basic circles", story: "Button swells, chevron nudges", color: "#FF8F4A",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c16f43" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF8F4A"/>
    <g data-part="mark">
    <path d="M31.77 20.01 Q30.52 18.79 29.3 20.04 L24.56 24.91 Q24 25.48 23.44 24.91 L18.7 20.04 Q17.48 18.79 16.23 20.01 L16.23 20.01 Q14.98 21.23 16.2 22.48 L23.44 29.93 Q24 30.5 24.56 29.93 L31.8 22.48 Q33.02 21.23 31.77 20.01 Z" fill="#ffe6d7"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M31.77 20.01 Q30.52 18.79 29.3 20.04 L24.56 24.91 Q24 25.48 23.44 24.91 L18.7 20.04 Q17.48 18.79 16.23 20.01 L16.23 20.01 Q14.98 21.23 16.2 22.48 L23.44 29.93 Q24 30.5 24.56 29.93 L31.8 22.48 Q33.02 21.23 31.77 20.01 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M31.77 20.01 L24 27.99 L16.23 20.01"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [0, 4.4], hold: 70, sfx: "stepdown", delay: 150 },
  ],
};
