// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "line-dotted", label: "Line dotted", group: "Borders & spacing", story: "Runs in dots", color: "#FF8F4A",
  body: "ui", size: 0.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="a">
    <path class="sh" d="M3 24 A4.4 4.4 0 1 0 11.8 24 A4.4 4.4 0 1 0 3 24 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M3 24 A4.4 4.4 0 1 0 11.8 24 A4.4 4.4 0 1 0 3 24 Z" fill="#FF8F4A"/>
    <path class="sh" d="M19.6 24 A4.4 4.4 0 1 0 28.4 24 A4.4 4.4 0 1 0 19.6 24 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M19.6 24 A4.4 4.4 0 1 0 28.4 24 A4.4 4.4 0 1 0 19.6 24 Z" fill="#FF8F4A"/>
    <path class="sh" d="M36.2 24 A4.4 4.4 0 1 0 45 24 A4.4 4.4 0 1 0 36.2 24 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M36.2 24 A4.4 4.4 0 1 0 45 24 A4.4 4.4 0 1 0 36.2 24 Z" fill="#FF8F4A"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="a">
    <path class="gap" d="M3 24 A4.4 4.4 0 1 0 11.8 24 A4.4 4.4 0 1 0 3 24 Z"/>
    <path d="M3 24 A4.4 4.4 0 1 0 11.8 24 A4.4 4.4 0 1 0 3 24 Z"/>
    <path class="gap" d="M19.6 24 A4.4 4.4 0 1 0 28.4 24 A4.4 4.4 0 1 0 19.6 24 Z"/>
    <path d="M19.6 24 A4.4 4.4 0 1 0 28.4 24 A4.4 4.4 0 1 0 19.6 24 Z"/>
    <path class="gap" d="M36.2 24 A4.4 4.4 0 1 0 45 24 A4.4 4.4 0 1 0 36.2 24 Z"/>
    <path d="M36.2 24 A4.4 4.4 0 1 0 45 24 A4.4 4.4 0 1 0 36.2 24 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="a">
    <path class="s" d="M3 24 A4.4 4.4 0 1 0 11.8 24 A4.4 4.4 0 1 0 3 24 Z"/>
    <path class="s" d="M19.6 24 A4.4 4.4 0 1 0 28.4 24 A4.4 4.4 0 1 0 19.6 24 Z"/>
    <path class="s" d="M36.2 24 A4.4 4.4 0 1 0 45 24 A4.4 4.4 0 1 0 36.2 24 Z"/>
    </g>
    </g>`,
  pen: { 0: "M6.9 24 L7.9 24", 1: "M23.5 24 L24.5 24", 2: "M40.1 24 L41.1 24" },
  parts: { all: null, a: "all" },
  motion: [
    { verb: "slide", part: "all", by: [3, 0], hold: 50, sfx: "dots" },
  ],
};
