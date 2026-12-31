// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "map-pin-square", label: "Map pin square", group: "Things on a square", story: "Button presses, pin lands", color: "#FF5263",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c14256" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FF5263"/>
    <g data-part="mark">
    <path d="M24 32.93 C21.02 29.21 17.12 25.67 17.12 21.77 A6.88 6.88 0 0 1 30.88 21.77 C30.88 25.67 26.98 29.21 24 32.93 Z M21.49 21.77 A2.51 2.51 0 1 0 26.51 21.77 A2.51 2.51 0 1 0 21.49 21.77 Z" fill="#ffd9dd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 32.93 C21.02 29.21 17.12 25.67 17.12 21.77 A6.88 6.88 0 0 1 30.88 21.77 C30.88 25.67 26.98 29.21 24 32.93 Z M21.49 21.77 A2.51 2.51 0 1 0 26.51 21.77 A2.51 2.51 0 1 0 21.49 21.77 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M24 32.93 C21.02 29.21 17.12 25.67 17.12 21.77 A6.88 6.88 0 0 1 30.88 21.77 C30.88 25.67 26.98 29.21 24 32.93 Z"/>
    <path class="s" d="M21.49 21.77 A2.51 2.51 0 1 0 26.51 21.77 A2.51 2.51 0 1 0 21.49 21.77 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [0, -4], hold: 70, sfx: "drop", delay: 150 },
  ],
};
