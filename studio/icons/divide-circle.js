// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "divide-circle", label: "Divide circle", group: "Basic circles", story: "Button swells, dots hop", color: "#9B6BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#7754c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M15.81 24 Q15.81 25.75 17.56 25.75 L30.44 25.75 Q32.19 25.75 32.19 24 L32.19 24 Q32.19 22.25 30.44 22.25 L17.56 22.25 Q15.81 22.25 15.81 24 Z" fill="#e9deff"/>
    <path d="M21.69 17.07 A2.31 2.31 0 1 0 26.31 17.07 A2.31 2.31 0 1 0 21.69 17.07 Z" fill="#e9deff"/>
    <path d="M21.69 30.93 A2.31 2.31 0 1 0 26.31 30.93 A2.31 2.31 0 1 0 21.69 30.93 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M15.81 24 Q15.81 25.75 17.56 25.75 L30.44 25.75 Q32.19 25.75 32.19 24 L32.19 24 Q32.19 22.25 30.44 22.25 L17.56 22.25 Q15.81 22.25 15.81 24 Z"/>
    <path class="ko" d="M21.69 17.07 A2.31 2.31 0 1 0 26.31 17.07 A2.31 2.31 0 1 0 21.69 17.07 Z"/>
    <path class="ko" d="M21.69 30.93 A2.31 2.31 0 1 0 26.31 30.93 A2.31 2.31 0 1 0 21.69 30.93 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M15.81 24 L32.19 24"/>
    <circle class="dot" cx="24" cy="17.07" r="1.85"/>
    <circle class="dot" cx="24" cy="30.93" r="1.85"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [0, -3], hold: 70, sfx: "split", delay: 150 },
  ],
};
