// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "rows-2", label: "Rows 2", group: "Layout", story: "Two rows shift in turn", color: "#FF8F4A",
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="c1">
    <path class="sh" d="M8 4 H40 A3 3 0 0 1 43 7 V19.4 A3 3 0 0 1 40 22.4 H8 A3 3 0 0 1 5 19.4 V7 A3 3 0 0 1 8 4 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M8 4 H40 A3 3 0 0 1 43 7 V19.4 A3 3 0 0 1 40 22.4 H8 A3 3 0 0 1 5 19.4 V7 A3 3 0 0 1 8 4 Z" fill="#FF8F4A"/>
    </g>
    <g data-part="c2">
    <path class="sh" d="M8 25.6 H40 A3 3 0 0 1 43 28.6 V41 A3 3 0 0 1 40 44 H8 A3 3 0 0 1 5 41 V28.6 A3 3 0 0 1 8 25.6 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M8 25.6 H40 A3 3 0 0 1 43 28.6 V41 A3 3 0 0 1 40 44 H8 A3 3 0 0 1 5 41 V28.6 A3 3 0 0 1 8 25.6 Z" fill="#FF8F4A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="c1">
    <path class="gap" d="M8 4 H40 A3 3 0 0 1 43 7 V19.4 A3 3 0 0 1 40 22.4 H8 A3 3 0 0 1 5 19.4 V7 A3 3 0 0 1 8 4 Z"/>
    <path d="M8 4 H40 A3 3 0 0 1 43 7 V19.4 A3 3 0 0 1 40 22.4 H8 A3 3 0 0 1 5 19.4 V7 A3 3 0 0 1 8 4 Z"/>
    </g>
    <g data-part="c2">
    <path class="gap" d="M8 25.6 H40 A3 3 0 0 1 43 28.6 V41 A3 3 0 0 1 40 44 H8 A3 3 0 0 1 5 41 V28.6 A3 3 0 0 1 8 25.6 Z"/>
    <path d="M8 25.6 H40 A3 3 0 0 1 43 28.6 V41 A3 3 0 0 1 40 44 H8 A3 3 0 0 1 5 41 V28.6 A3 3 0 0 1 8 25.6 Z"/>
    </g>`,
  line: `
    <g data-part="c1">
    <path class="s" d="M8 4 H40 A3 3 0 0 1 43 7 V19.4 A3 3 0 0 1 40 22.4 H8 A3 3 0 0 1 5 19.4 V7 A3 3 0 0 1 8 4 Z"/>
    </g>
    <g data-part="c2">
    <path class="s" d="M8 25.6 H40 A3 3 0 0 1 43 28.6 V41 A3 3 0 0 1 40 44 H8 A3 3 0 0 1 5 41 V28.6 A3 3 0 0 1 8 25.6 Z"/>
    </g>`,
  pen: { 0: [22.4, 7.4], 1: [38.6, 7.4] },
  parts: { c1: null, c2: null },
  motion: [
    { verb: "slide", part: "c1", by: [3, 0], hold: 40, material: "drawer", delay: 0, sfx: "rows" },
    { verb: "slide", part: "c2", by: [3, 0], hold: 40, sfx: "none", delay: 90 },
  ],
};
