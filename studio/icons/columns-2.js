// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "columns-2", label: "Columns 2", group: "Layout", story: "Two columns rise in turn", color: "#5B7CFF",
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="c1">
    <path class="sh" d="M7 5 H19.4 A3 3 0 0 1 22.4 8 V40 A3 3 0 0 1 19.4 43 H7 A3 3 0 0 1 4 40 V8 A3 3 0 0 1 7 5 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M7 5 H19.4 A3 3 0 0 1 22.4 8 V40 A3 3 0 0 1 19.4 43 H7 A3 3 0 0 1 4 40 V8 A3 3 0 0 1 7 5 Z" fill="#5B7CFF"/>
    </g>
    <g data-part="c2">
    <path class="sh" d="M28.6 5 H41 A3 3 0 0 1 44 8 V40 A3 3 0 0 1 41 43 H28.6 A3 3 0 0 1 25.6 40 V8 A3 3 0 0 1 28.6 5 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M28.6 5 H41 A3 3 0 0 1 44 8 V40 A3 3 0 0 1 41 43 H28.6 A3 3 0 0 1 25.6 40 V8 A3 3 0 0 1 28.6 5 Z" fill="#5B7CFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="c1">
    <path class="gap" d="M7 5 H19.4 A3 3 0 0 1 22.4 8 V40 A3 3 0 0 1 19.4 43 H7 A3 3 0 0 1 4 40 V8 A3 3 0 0 1 7 5 Z"/>
    <path d="M7 5 H19.4 A3 3 0 0 1 22.4 8 V40 A3 3 0 0 1 19.4 43 H7 A3 3 0 0 1 4 40 V8 A3 3 0 0 1 7 5 Z"/>
    </g>
    <g data-part="c2">
    <path class="gap" d="M28.6 5 H41 A3 3 0 0 1 44 8 V40 A3 3 0 0 1 41 43 H28.6 A3 3 0 0 1 25.6 40 V8 A3 3 0 0 1 28.6 5 Z"/>
    <path d="M28.6 5 H41 A3 3 0 0 1 44 8 V40 A3 3 0 0 1 41 43 H28.6 A3 3 0 0 1 25.6 40 V8 A3 3 0 0 1 28.6 5 Z"/>
    </g>`,
  line: `
    <g data-part="c1">
    <path class="s" d="M7 5 H19.4 A3 3 0 0 1 22.4 8 V40 A3 3 0 0 1 19.4 43 H7 A3 3 0 0 1 4 40 V8 A3 3 0 0 1 7 5 Z"/>
    </g>
    <g data-part="c2">
    <path class="s" d="M28.6 5 H41 A3 3 0 0 1 44 8 V40 A3 3 0 0 1 41 43 H28.6 A3 3 0 0 1 25.6 40 V8 A3 3 0 0 1 28.6 5 Z"/>
    </g>`,
  pen: { 0: [3.2, 7.4], 1: [18.8, 7.4] },
  parts: { c1: null, c2: null },
  motion: [
    { verb: "slide", part: "c1", by: [0, -3], hold: 40, sfx: "rows", delay: 0 },
    { verb: "slide", part: "c2", by: [0, -3], hold: 40, sfx: "none", delay: 90 },
  ],
};
