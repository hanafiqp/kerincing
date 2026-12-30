// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "search-square", label: "Search square", group: "Basic squares", story: "Button presses, lens looks round", color: "#46C8FF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#3899c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#46C8FF"/>
    <g data-part="mark">
    <path d="M27.53 30.21 A1.9 1.9 0 0 1 30.21 27.53 L35.9 33.22 A1.9 1.9 0 0 1 33.22 35.9 Z" fill="#d6f3ff"/>
    <path d="M13.76 22.08 A8.32 8.32 0 1 0 30.4 22.08 A8.32 8.32 0 1 0 13.76 22.08 Z" fill="#d6f3ff"/>
    <path d="M17.25 22.08 A4.83 4.83 0 1 0 26.91 22.08 A4.83 4.83 0 1 0 17.25 22.08 Z" fill="#46C8FF"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M27.53 30.21 A1.9 1.9 0 0 1 30.21 27.53 L35.9 33.22 A1.9 1.9 0 0 1 33.22 35.9 Z"/>
    <path class="ko" d="M13.76 22.08 A8.32 8.32 0 1 0 30.4 22.08 A8.32 8.32 0 1 0 13.76 22.08 Z"/>
    <path d="M17.5 22.08 A4.58 4.58 0 1 0 26.66 22.08 A4.58 4.58 0 1 0 17.5 22.08 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M28.07 28.07 L34.56 34.56"/>
    <circle class="s lt" cx="22.08" cy="22.08" r="8.32"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { verb: "slide", part: "mark", by: [-4, -3], hold: 160, sfx: "look", delay: 150 },
  ],
};
