// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ring-shape", label: "Ring shape", group: "Basic shapes", story: "Rolls all the way round", color: "#8B6CFF",
  body: "metal", size: 0.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shape">
    <path class="sh" d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z M24 14.6 A9.4 9.4 0 1 1 24 33.4 A9.4 9.4 0 1 1 24 14.6 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z M24 14.6 A9.4 9.4 0 1 1 24 33.4 A9.4 9.4 0 1 1 24 14.6 Z" fill="#8B6CFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shape">
    <path class="gap" d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z M24 14.6 A9.4 9.4 0 1 1 24 33.4 A9.4 9.4 0 1 1 24 14.6 Z"/>
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z M24 14.6 A9.4 9.4 0 1 1 24 33.4 A9.4 9.4 0 1 1 24 14.6 Z"/>
    </g>`,
  line: `
    <g data-part="shape">
    <path class="s" d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z M24 14.6 A9.4 9.4 0 1 1 24 33.4 A9.4 9.4 0 1 1 24 14.6 Z"/>
    </g>`,
  parts: { shape: null },
  motion: [
    { verb: "spin", part: "shape", pivot: [24, 24], turns: 1, duration: 900, sfx: "jingle" },
  ],
};
