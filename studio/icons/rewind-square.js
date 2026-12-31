// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "rewind-square", label: "Rewind square", group: "Signs on a square", story: "Button presses, rushes back", color: "#FF8F4A",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c16f43" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FF8F4A"/>
    <g data-part="mark">
    <path d="M32.56 29.02 Q32.56 30.7 31.24 29.67 L25.13 25.02 Q23.81 24 25.13 22.98 L31.24 18.33 Q32.56 17.3 32.56 18.98 Z" fill="#ffe6d7"/>
    <path d="M23.81 29.02 Q23.81 30.7 22.49 29.67 L16.39 25.02 Q15.07 24 16.39 22.98 L22.49 18.33 Q23.81 17.3 23.81 18.98 Z" fill="#ffe6d7"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M32.56 29.02 Q32.56 30.7 31.24 29.67 L25.13 25.02 Q23.81 24 25.13 22.98 L31.24 18.33 Q32.56 17.3 32.56 18.98 Z"/>
    <path class="ko" d="M23.81 29.02 Q23.81 30.7 22.49 29.67 L16.39 25.02 Q15.07 24 16.39 22.98 L22.49 18.33 Q23.81 17.3 23.81 18.98 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M32.56 29.02 Q32.56 30.7 31.24 29.67 L25.13 25.02 Q23.81 24 25.13 22.98 L31.24 18.33 Q32.56 17.3 32.56 18.98 Z"/>
    <path class="s lt" d="M23.81 29.02 Q23.81 30.7 22.49 29.67 L16.39 25.02 Q15.07 24 16.39 22.98 L22.49 18.33 Q23.81 17.3 23.81 18.98 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [-4, 0], hold: 70, sfx: "leap", beats: 2, delay: 150 },
  ],
};
