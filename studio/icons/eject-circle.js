// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "eject-circle", label: "Eject circle", group: "Signs on a circle", story: "Button swells, pops out", color: "#FF6FA5",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c15787" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF6FA5"/>
    <g data-part="mark">
    <path d="M22.94 16.93 Q24 15.63 25.06 16.93 L31.12 24.37 Q32.18 25.67 30.51 25.67 L17.49 25.67 Q15.82 25.67 16.88 24.37 Z" fill="#ffdfeb"/>
    <path d="M17.86 28.09 H30.14 A1.67 1.67 0 0 1 31.81 29.77 V30.14 A1.67 1.67 0 0 1 30.14 31.81 H17.86 A1.67 1.67 0 0 1 16.19 30.14 V29.77 A1.67 1.67 0 0 1 17.86 28.09 Z" fill="#ffdfeb"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M22.94 16.93 Q24 15.63 25.06 16.93 L31.12 24.37 Q32.18 25.67 30.51 25.67 L17.49 25.67 Q15.82 25.67 16.88 24.37 Z"/>
    <path class="ko" d="M17.86 28.09 H30.14 A1.67 1.67 0 0 1 31.81 29.77 V30.14 A1.67 1.67 0 0 1 30.14 31.81 H17.86 A1.67 1.67 0 0 1 16.19 30.14 V29.77 A1.67 1.67 0 0 1 17.86 28.09 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M22.94 16.93 Q24 15.63 25.06 16.93 L31.12 24.37 Q32.18 25.67 30.51 25.67 L17.49 25.67 Q15.82 25.67 16.88 24.37 Z"/>
    <path class="s lt" d="M17.86 28.09 H30.14 A1.67 1.67 0 0 1 31.81 29.77 V30.14 A1.67 1.67 0 0 1 30.14 31.81 H17.86 A1.67 1.67 0 0 1 16.19 30.14 V29.77 A1.67 1.67 0 0 1 17.86 28.09 Z"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [0, -4], hold: 70, sfx: "rise", delay: 150 },
  ],
};
