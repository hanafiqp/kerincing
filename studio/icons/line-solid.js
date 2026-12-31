// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "line-solid", label: "Line solid", group: "Borders & spacing", story: "Runs without a break", color: "#5B7CFF",
  body: "ui", size: 0.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="a">
    <path class="sh" d="M7 20.4 H41 A3.4 3.4 0 0 1 44.4 23.8 V24.2 A3.4 3.4 0 0 1 41 27.6 H7 A3.4 3.4 0 0 1 3.6 24.2 V23.8 A3.4 3.4 0 0 1 7 20.4 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M7 20.4 H41 A3.4 3.4 0 0 1 44.4 23.8 V24.2 A3.4 3.4 0 0 1 41 27.6 H7 A3.4 3.4 0 0 1 3.6 24.2 V23.8 A3.4 3.4 0 0 1 7 20.4 Z" fill="#5B7CFF"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="a">
    <path class="gap" d="M7 20.4 H41 A3.4 3.4 0 0 1 44.4 23.8 V24.2 A3.4 3.4 0 0 1 41 27.6 H7 A3.4 3.4 0 0 1 3.6 24.2 V23.8 A3.4 3.4 0 0 1 7 20.4 Z"/>
    <path d="M7 20.4 H41 A3.4 3.4 0 0 1 44.4 23.8 V24.2 A3.4 3.4 0 0 1 41 27.6 H7 A3.4 3.4 0 0 1 3.6 24.2 V23.8 A3.4 3.4 0 0 1 7 20.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="a">
    <path class="s" d="M7 20.4 H41 A3.4 3.4 0 0 1 44.4 23.8 V24.2 A3.4 3.4 0 0 1 41 27.6 H7 A3.4 3.4 0 0 1 3.6 24.2 V23.8 A3.4 3.4 0 0 1 7 20.4 Z"/>
    </g>
    </g>`,
  pen: { 0: "M43.1 24 L4.9 24" },
  parts: { all: null, a: "all" },
  motion: [
    { verb: "slide", part: "all", by: [4, 0], hold: 50, sfx: "write" },
  ],
};
