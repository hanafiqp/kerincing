// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cursor-square", label: "Cursor square", group: "Signs on a square", story: "Button presses, pointer taps", color: "#5B7CFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#4861c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#5B7CFF"/>
    <g data-part="mark">
    <path d="M17.82 17.77 Q17.3 16.19 18.87 16.8 L30.44 21.4 Q31.81 21.95 30.53 22.7 L26.16 25.21 Q25.67 25.49 25.43 25.99 L23.18 30.47 Q22.51 31.81 22.05 30.4 Z" fill="#dbe2ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.82 17.77 Q17.3 16.19 18.87 16.8 L30.44 21.4 Q31.81 21.95 30.53 22.7 L26.16 25.21 Q25.67 25.49 25.43 25.99 L23.18 30.47 Q22.51 31.81 22.05 30.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M17.82 17.77 Q17.3 16.19 18.87 16.8 L30.44 21.4 Q31.81 21.95 30.53 22.7 L26.16 25.21 Q25.67 25.49 25.43 25.99 L23.18 30.47 Q22.51 31.81 22.05 30.4 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [-3, -3], hold: 70, sfx: "key", delay: 150 },
  ],
};
