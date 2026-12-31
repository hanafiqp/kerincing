// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cursor-circle", label: "Cursor circle", group: "Signs on a circle", story: "Button swells, pointer taps", color: "#5B7CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#4861c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#5B7CFF"/>
    <g data-part="mark">
    <path d="M17.82 17.77 Q17.3 16.19 18.87 16.8 L30.44 21.4 Q31.81 21.95 30.53 22.7 L26.16 25.21 Q25.67 25.49 25.43 25.99 L23.18 30.47 Q22.51 31.81 22.05 30.4 Z" fill="#dbe2ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.82 17.77 Q17.3 16.19 18.87 16.8 L30.44 21.4 Q31.81 21.95 30.53 22.7 L26.16 25.21 Q25.67 25.49 25.43 25.99 L23.18 30.47 Q22.51 31.81 22.05 30.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M17.82 17.77 Q17.3 16.19 18.87 16.8 L30.44 21.4 Q31.81 21.95 30.53 22.7 L26.16 25.21 Q25.67 25.49 25.43 25.99 L23.18 30.47 Q22.51 31.81 22.05 30.4 Z"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [-3, -3], hold: 70, sfx: "key", delay: 150 },
  ],
};
