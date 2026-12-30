// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-down-left-circle", label: "Arrow down left circle", group: "Basic circles", story: "Button swells, arrow darts", color: "#FF6FA5",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c15787" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF6FA5"/>
    <g data-part="mark">
    <path d="M29.72 18.28 Q28.49 17.04 27.25 18.28 L18.84 26.69 Q17.6 27.93 18.84 29.16 L18.84 29.16 Q20.07 30.4 21.31 29.16 L29.72 20.75 Q30.96 19.51 29.72 18.28 Z" fill="#ffdfeb"/>
    <path d="M28.33 29.44 Q28.33 27.69 26.58 27.69 L21.11 27.69 Q20.31 27.69 20.31 26.89 L20.31 21.42 Q20.31 19.67 18.56 19.67 L18.56 19.67 Q16.81 19.67 16.81 21.42 L16.81 30.39 Q16.81 31.19 17.61 31.19 L26.58 31.19 Q28.33 31.19 28.33 29.44 Z" fill="#ffdfeb"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M29.72 18.28 Q28.49 17.04 27.25 18.28 L18.84 26.69 Q17.6 27.93 18.84 29.16 L18.84 29.16 Q20.07 30.4 21.31 29.16 L29.72 20.75 Q30.96 19.51 29.72 18.28 Z"/>
    <path class="ko" d="M28.33 29.44 Q28.33 27.69 26.58 27.69 L21.11 27.69 Q20.31 27.69 20.31 26.89 L20.31 21.42 Q20.31 19.67 18.56 19.67 L18.56 19.67 Q16.81 19.67 16.81 21.42 L16.81 30.39 Q16.81 31.19 17.61 31.19 L26.58 31.19 Q28.33 31.19 28.33 29.44 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M29.72 18.28 L18.84 29.16 M28.33 29.44 L18.56 29.44 L18.56 19.67"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [-3.5, 3.5], hold: 70, sfx: "fall", delay: 150 },
  ],
};
