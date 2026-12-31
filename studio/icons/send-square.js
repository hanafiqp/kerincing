// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "send-square", label: "Send square", group: "Signs on a square", story: "Button presses, plane flies off", color: "#3F9BFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#3378c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#3F9BFF"/>
    <g data-part="mark">
    <path d="M31.51 16.23 Q32.56 15.82 32.15 16.86 L26.34 31.35 Q25.86 32.56 25.32 31.37 L22.94 26.18 Q22.7 25.67 22.18 25.45 L16.63 23.03 Q15.44 22.51 16.65 22.03 Z" fill="#d5e9ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M31.51 16.23 Q32.56 15.82 32.15 16.86 L26.34 31.35 Q25.86 32.56 25.32 31.37 L22.94 26.18 Q22.7 25.67 22.18 25.45 L16.63 23.03 Q15.44 22.51 16.65 22.03 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M31.51 16.23 Q32.56 15.82 32.15 16.86 L26.34 31.35 Q25.86 32.56 25.32 31.37 L22.94 26.18 Q22.7 25.67 22.18 25.45 L16.63 23.03 Q15.44 22.51 16.65 22.03 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [4, -4], hold: 70, sfx: "sent", delay: 150 },
  ],
};
