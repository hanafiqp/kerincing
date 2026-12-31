// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "eject-square", label: "Eject square", group: "Signs on a square", story: "Button presses, pops out", color: "#FF6FA5",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c15787" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FF6FA5"/>
    <g data-part="mark">
    <path d="M22.94 16.93 Q24 15.63 25.06 16.93 L31.12 24.37 Q32.18 25.67 30.51 25.67 L17.49 25.67 Q15.82 25.67 16.88 24.37 Z" fill="#ffdfeb"/>
    <path d="M17.86 28.09 H30.14 A1.67 1.67 0 0 1 31.81 29.77 V30.14 A1.67 1.67 0 0 1 30.14 31.81 H17.86 A1.67 1.67 0 0 1 16.19 30.14 V29.77 A1.67 1.67 0 0 1 17.86 28.09 Z" fill="#ffdfeb"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M22.94 16.93 Q24 15.63 25.06 16.93 L31.12 24.37 Q32.18 25.67 30.51 25.67 L17.49 25.67 Q15.82 25.67 16.88 24.37 Z"/>
    <path class="ko" d="M17.86 28.09 H30.14 A1.67 1.67 0 0 1 31.81 29.77 V30.14 A1.67 1.67 0 0 1 30.14 31.81 H17.86 A1.67 1.67 0 0 1 16.19 30.14 V29.77 A1.67 1.67 0 0 1 17.86 28.09 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M22.94 16.93 Q24 15.63 25.06 16.93 L31.12 24.37 Q32.18 25.67 30.51 25.67 L17.49 25.67 Q15.82 25.67 16.88 24.37 Z"/>
    <path class="s lt" d="M17.86 28.09 H30.14 A1.67 1.67 0 0 1 31.81 29.77 V30.14 A1.67 1.67 0 0 1 30.14 31.81 H17.86 A1.67 1.67 0 0 1 16.19 30.14 V29.77 A1.67 1.67 0 0 1 17.86 28.09 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [0, -4], hold: 70, sfx: "rise", delay: 150 },
  ],
};
