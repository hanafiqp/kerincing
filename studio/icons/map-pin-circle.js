// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "map-pin-circle", label: "Map pin circle", group: "Things on a circle", story: "Button swells, pin lands", color: "#FF5263",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c14256" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF5263"/>
    <g data-part="mark">
    <path d="M24 32.93 C21.02 29.21 17.12 25.67 17.12 21.77 A6.88 6.88 0 0 1 30.88 21.77 C30.88 25.67 26.98 29.21 24 32.93 Z M21.49 21.77 A2.51 2.51 0 1 0 26.51 21.77 A2.51 2.51 0 1 0 21.49 21.77 Z" fill="#ffd9dd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 32.93 C21.02 29.21 17.12 25.67 17.12 21.77 A6.88 6.88 0 0 1 30.88 21.77 C30.88 25.67 26.98 29.21 24 32.93 Z M21.49 21.77 A2.51 2.51 0 1 0 26.51 21.77 A2.51 2.51 0 1 0 21.49 21.77 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M24 32.93 C21.02 29.21 17.12 25.67 17.12 21.77 A6.88 6.88 0 0 1 30.88 21.77 C30.88 25.67 26.98 29.21 24 32.93 Z"/>
    <path class="s" d="M21.49 21.77 A2.51 2.51 0 1 0 26.51 21.77 A2.51 2.51 0 1 0 21.49 21.77 Z"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [0, -4], hold: 70, sfx: "drop", delay: 150 },
  ],
};
