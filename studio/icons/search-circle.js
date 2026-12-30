// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "search-circle", label: "Search circle", group: "Basic circles", story: "Button swells, lens looks round", color: "#46C8FF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#3899c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#46C8FF"/>
    <g data-part="mark">
    <path d="M27.53 30.21 A1.9 1.9 0 0 1 30.21 27.53 L35.9 33.22 A1.9 1.9 0 0 1 33.22 35.9 Z" fill="#d6f3ff"/>
    <path d="M13.76 22.08 A8.32 8.32 0 1 0 30.4 22.08 A8.32 8.32 0 1 0 13.76 22.08 Z" fill="#d6f3ff"/>
    <path d="M17.25 22.08 A4.83 4.83 0 1 0 26.91 22.08 A4.83 4.83 0 1 0 17.25 22.08 Z" fill="#46C8FF"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M27.53 30.21 A1.9 1.9 0 0 1 30.21 27.53 L35.9 33.22 A1.9 1.9 0 0 1 33.22 35.9 Z"/>
    <path class="ko" d="M13.76 22.08 A8.32 8.32 0 1 0 30.4 22.08 A8.32 8.32 0 1 0 13.76 22.08 Z"/>
    <path d="M17.5 22.08 A4.58 4.58 0 1 0 26.66 22.08 A4.58 4.58 0 1 0 17.5 22.08 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M28.07 28.07 L34.56 34.56"/>
    <circle class="s lt" cx="22.08" cy="22.08" r="8.32"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { verb: "slide", part: "mark", by: [-4, -3], hold: 160, sfx: "look", delay: 150 },
  ],
};
