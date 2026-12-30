// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "columns-3", label: "Columns 3", group: "Layout", story: "Three columns rise in turn", color: "#2FC274",
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="c1">
    <path class="sh" d="M7 5 H12.6 A3 3 0 0 1 15.6 8 V40 A3 3 0 0 1 12.6 43 H7 A3 3 0 0 1 4 40 V8 A3 3 0 0 1 7 5 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M7 5 H12.6 A3 3 0 0 1 15.6 8 V40 A3 3 0 0 1 12.6 43 H7 A3 3 0 0 1 4 40 V8 A3 3 0 0 1 7 5 Z" fill="#2FC274"/>
    </g>
    <g data-part="c2">
    <path class="sh" d="M21.2 5 H26.8 A3 3 0 0 1 29.8 8 V40 A3 3 0 0 1 26.8 43 H21.2 A3 3 0 0 1 18.2 40 V8 A3 3 0 0 1 21.2 5 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M21.2 5 H26.8 A3 3 0 0 1 29.8 8 V40 A3 3 0 0 1 26.8 43 H21.2 A3 3 0 0 1 18.2 40 V8 A3 3 0 0 1 21.2 5 Z" fill="#2FC274"/>
    </g>
    <g data-part="c3">
    <path class="sh" d="M35.4 5 H41 A3 3 0 0 1 44 8 V40 A3 3 0 0 1 41 43 H35.4 A3 3 0 0 1 32.4 40 V8 A3 3 0 0 1 35.4 5 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M35.4 5 H41 A3 3 0 0 1 44 8 V40 A3 3 0 0 1 41 43 H35.4 A3 3 0 0 1 32.4 40 V8 A3 3 0 0 1 35.4 5 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="c1">
    <path class="gap" d="M7 5 H12.6 A3 3 0 0 1 15.6 8 V40 A3 3 0 0 1 12.6 43 H7 A3 3 0 0 1 4 40 V8 A3 3 0 0 1 7 5 Z"/>
    <path d="M7 5 H12.6 A3 3 0 0 1 15.6 8 V40 A3 3 0 0 1 12.6 43 H7 A3 3 0 0 1 4 40 V8 A3 3 0 0 1 7 5 Z"/>
    </g>
    <g data-part="c2">
    <path class="gap" d="M21.2 5 H26.8 A3 3 0 0 1 29.8 8 V40 A3 3 0 0 1 26.8 43 H21.2 A3 3 0 0 1 18.2 40 V8 A3 3 0 0 1 21.2 5 Z"/>
    <path d="M21.2 5 H26.8 A3 3 0 0 1 29.8 8 V40 A3 3 0 0 1 26.8 43 H21.2 A3 3 0 0 1 18.2 40 V8 A3 3 0 0 1 21.2 5 Z"/>
    </g>
    <g data-part="c3">
    <path class="gap" d="M35.4 5 H41 A3 3 0 0 1 44 8 V40 A3 3 0 0 1 41 43 H35.4 A3 3 0 0 1 32.4 40 V8 A3 3 0 0 1 35.4 5 Z"/>
    <path d="M35.4 5 H41 A3 3 0 0 1 44 8 V40 A3 3 0 0 1 41 43 H35.4 A3 3 0 0 1 32.4 40 V8 A3 3 0 0 1 35.4 5 Z"/>
    </g>`,
  line: `
    <g data-part="c1">
    <path class="s" d="M7 5 H12.6 A3 3 0 0 1 15.6 8 V40 A3 3 0 0 1 12.6 43 H7 A3 3 0 0 1 4 40 V8 A3 3 0 0 1 7 5 Z"/>
    </g>
    <g data-part="c2">
    <path class="s" d="M21.2 5 H26.8 A3 3 0 0 1 29.8 8 V40 A3 3 0 0 1 26.8 43 H21.2 A3 3 0 0 1 18.2 40 V8 A3 3 0 0 1 21.2 5 Z"/>
    </g>
    <g data-part="c3">
    <path class="s" d="M35.4 5 H41 A3 3 0 0 1 44 8 V40 A3 3 0 0 1 41 43 H35.4 A3 3 0 0 1 32.4 40 V8 A3 3 0 0 1 35.4 5 Z"/>
    </g>`,
  pen: { 1: [45.8, 6.7], 2: [12.2, 6.7] },
  parts: { c1: null, c2: null, c3: null },
  motion: [
    { verb: "slide", part: "c1", by: [0, -3], hold: 40, sfx: "rows", delay: 0 },
    { verb: "slide", part: "c2", by: [0, -3], hold: 40, sfx: "none", delay: 90 },
    { verb: "slide", part: "c3", by: [0, -3], hold: 40, sfx: "none", delay: 180 },
  ],
};
