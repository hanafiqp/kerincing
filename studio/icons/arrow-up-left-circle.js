// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-up-left-circle", label: "Arrow up left circle", group: "Basic circles", story: "Button swells, arrow darts", color: "#FF5263",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c14256" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF5263"/>
    <g data-part="mark">
    <path d="M29.72 29.72 Q30.96 28.49 29.72 27.25 L21.31 18.84 Q20.07 17.6 18.84 18.84 L18.84 18.84 Q17.6 20.07 18.84 21.31 L27.25 29.72 Q28.49 30.96 29.72 29.72 Z" fill="#ffd9dd"/>
    <path d="M18.56 28.33 Q20.31 28.33 20.31 26.58 L20.31 21.11 Q20.31 20.31 21.11 20.31 L26.58 20.31 Q28.33 20.31 28.33 18.56 L28.33 18.56 Q28.33 16.81 26.58 16.81 L17.61 16.81 Q16.81 16.81 16.81 17.61 L16.81 26.58 Q16.81 28.33 18.56 28.33 Z" fill="#ffd9dd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M29.72 29.72 Q30.96 28.49 29.72 27.25 L21.31 18.84 Q20.07 17.6 18.84 18.84 L18.84 18.84 Q17.6 20.07 18.84 21.31 L27.25 29.72 Q28.49 30.96 29.72 29.72 Z"/>
    <path class="ko" d="M18.56 28.33 Q20.31 28.33 20.31 26.58 L20.31 21.11 Q20.31 20.31 21.11 20.31 L26.58 20.31 Q28.33 20.31 28.33 18.56 L28.33 18.56 Q28.33 16.81 26.58 16.81 L17.61 16.81 Q16.81 16.81 16.81 17.61 L16.81 26.58 Q16.81 28.33 18.56 28.33 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M29.72 29.72 L18.84 18.84 M18.56 28.33 L18.56 18.56 L28.33 18.56"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [-3.5, -3.5], hold: 70, sfx: "rise", delay: 150 },
  ],
};
