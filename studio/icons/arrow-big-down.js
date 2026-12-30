// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-big-down", label: "Arrow big down", group: "Arrows & navigation", story: "A big drop", color: "#FF8A3D",
  body: "ui", size: 0.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="arrow">
    <path class="sh" d="M22 43.4 A3 3 0 0 0 26 43.4 L43 26 A2.6 2.6 0 0 0 41 21.6 L33 21.6 L33 7 A3 3 0 0 0 30 4 L18 4 A3 3 0 0 0 15 7 L15 21.6 L7 21.6 A2.6 2.6 0 0 0 5 26 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M22 43.4 A3 3 0 0 0 26 43.4 L43 26 A2.6 2.6 0 0 0 41 21.6 L33 21.6 L33 7 A3 3 0 0 0 30 4 L18 4 A3 3 0 0 0 15 7 L15 21.6 L7 21.6 A2.6 2.6 0 0 0 5 26 Z" fill="#FF8A3D"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="arrow">
    <path class="gap" d="M22 43.4 A3 3 0 0 0 26 43.4 L43 26 A2.6 2.6 0 0 0 41 21.6 L33 21.6 L33 7 A3 3 0 0 0 30 4 L18 4 A3 3 0 0 0 15 7 L15 21.6 L7 21.6 A2.6 2.6 0 0 0 5 26 Z"/>
    <path d="M22 43.4 A3 3 0 0 0 26 43.4 L43 26 A2.6 2.6 0 0 0 41 21.6 L33 21.6 L33 7 A3 3 0 0 0 30 4 L18 4 A3 3 0 0 0 15 7 L15 21.6 L7 21.6 A2.6 2.6 0 0 0 5 26 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="arrow">
    <path class="s" d="M22 43.4 A3 3 0 0 0 26 43.4 L43 26 A2.6 2.6 0 0 0 41 21.6 L33 21.6 L33 7 A3 3 0 0 0 30 4 L18 4 A3 3 0 0 0 15 7 L15 21.6 L7 21.6 A2.6 2.6 0 0 0 5 26 Z"/>
    </g>
    </g>`,
  pen: { 0: [44.6, 7.4] },
  parts: { all: null, arrow: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, 4], hold: 50, sfx: "fall" },
  ],
};
