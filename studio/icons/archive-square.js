// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "archive-square", label: "Archive square", group: "Things on a square", story: "Button presses, lid shuts", color: "#FF8F4A",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c16f43" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FF8F4A"/>
    <g data-part="mark">
    <path d="M16.93 16.19 H31.07 A1.3 1.3 0 0 1 32.37 17.49 V19.91 A1.3 1.3 0 0 1 31.07 21.21 H16.93 A1.3 1.3 0 0 1 15.63 19.91 V17.49 A1.3 1.3 0 0 1 16.93 16.19 Z M16.93 22.88 Q16.93 22.51 17.3 22.51 L30.7 22.51 Q31.07 22.51 31.07 22.88 L31.07 30.14 Q31.07 32.18 29.02 32.18 L18.98 32.18 Q16.93 32.18 16.93 30.14 Z M25.86 26.23 Q25.86 25.25 24.88 25.25 L23.12 25.25 Q22.14 25.25 22.14 26.23 L22.14 26.23 Q22.14 27.21 23.12 27.21 L24.88 27.21 Q25.86 27.21 25.86 26.23 Z" fill="#ffe6d7"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.93 16.19 H31.07 A1.3 1.3 0 0 1 32.37 17.49 V19.91 A1.3 1.3 0 0 1 31.07 21.21 H16.93 A1.3 1.3 0 0 1 15.63 19.91 V17.49 A1.3 1.3 0 0 1 16.93 16.19 Z M16.93 22.88 Q16.93 22.51 17.3 22.51 L30.7 22.51 Q31.07 22.51 31.07 22.88 L31.07 30.14 Q31.07 32.18 29.02 32.18 L18.98 32.18 Q16.93 32.18 16.93 30.14 Z M25.86 26.23 Q25.86 25.25 24.88 25.25 L23.12 25.25 Q22.14 25.25 22.14 26.23 L22.14 26.23 Q22.14 27.21 23.12 27.21 L24.88 27.21 Q25.86 27.21 25.86 26.23 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M16.93 16.19 H31.07 A1.3 1.3 0 0 1 32.37 17.49 V19.91 A1.3 1.3 0 0 1 31.07 21.21 H16.93 A1.3 1.3 0 0 1 15.63 19.91 V17.49 A1.3 1.3 0 0 1 16.93 16.19 Z"/>
    <path class="s lt" d="M16.93 22.88 Q16.93 22.51 17.3 22.51 L30.7 22.51 Q31.07 22.51 31.07 22.88 L31.07 30.14 Q31.07 32.18 29.02 32.18 L18.98 32.18 Q16.93 32.18 16.93 30.14 Z"/>
    <path d="M22.14 26.23 L25.86 26.23"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [0, 3], hold: 70, sfx: "tuck", delay: 150 },
  ],
};
