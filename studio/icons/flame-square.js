// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "flame-square", label: "Flame square", group: "Things on a square", story: "Button presses, flame flickers", color: "#FF8F4A",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c16f43" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FF8F4A"/>
    <g data-part="mark">
    <path d="M24.74 14.89 C25.49 18.79 30.7 21.02 30.7 26.23 A6.7 6.7 0 0 1 17.3 26.23 C17.3 23.26 18.98 21.4 20.28 19.72 C21.02 21.58 21.77 22.33 22.7 22.51 C22.33 19.91 22.88 16.93 24.74 14.89 Z" fill="#ffe6d7"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24.74 14.89 C25.49 18.79 30.7 21.02 30.7 26.23 A6.7 6.7 0 0 1 17.3 26.23 C17.3 23.26 18.98 21.4 20.28 19.72 C21.02 21.58 21.77 22.33 22.7 22.51 C22.33 19.91 22.88 16.93 24.74 14.89 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M24.74 14.89 C25.49 18.79 30.7 21.02 30.7 26.23 A6.7 6.7 0 0 1 17.3 26.23 C17.3 23.26 18.98 21.4 20.28 19.72 C21.02 21.58 21.77 22.33 22.7 22.51 C22.33 19.91 22.88 16.93 24.74 14.89 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "pop", scale: 1.2, sfx: "fire", beats: 2, gap: 150, delay: 150 },
  ],
};
