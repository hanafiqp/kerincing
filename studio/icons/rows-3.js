// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "rows-3", label: "Rows 3", group: "Layout", story: "Three rows shift in turn", color: "#16B8C4",
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="c1">
    <path class="sh" d="M8 4 H40 A3 3 0 0 1 43 7 V12.6 A3 3 0 0 1 40 15.6 H8 A3 3 0 0 1 5 12.6 V7 A3 3 0 0 1 8 4 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M8 4 H40 A3 3 0 0 1 43 7 V12.6 A3 3 0 0 1 40 15.6 H8 A3 3 0 0 1 5 12.6 V7 A3 3 0 0 1 8 4 Z" fill="#16B8C4"/>
    </g>
    <g data-part="c2">
    <path class="sh" d="M8 18.2 H40 A3 3 0 0 1 43 21.2 V26.8 A3 3 0 0 1 40 29.8 H8 A3 3 0 0 1 5 26.8 V21.2 A3 3 0 0 1 8 18.2 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M8 18.2 H40 A3 3 0 0 1 43 21.2 V26.8 A3 3 0 0 1 40 29.8 H8 A3 3 0 0 1 5 26.8 V21.2 A3 3 0 0 1 8 18.2 Z" fill="#16B8C4"/>
    </g>
    <g data-part="c3">
    <path class="sh" d="M8 32.4 H40 A3 3 0 0 1 43 35.4 V41 A3 3 0 0 1 40 44 H8 A3 3 0 0 1 5 41 V35.4 A3 3 0 0 1 8 32.4 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M8 32.4 H40 A3 3 0 0 1 43 35.4 V41 A3 3 0 0 1 40 44 H8 A3 3 0 0 1 5 41 V35.4 A3 3 0 0 1 8 32.4 Z" fill="#16B8C4"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="c1">
    <path class="gap" d="M8 4 H40 A3 3 0 0 1 43 7 V12.6 A3 3 0 0 1 40 15.6 H8 A3 3 0 0 1 5 12.6 V7 A3 3 0 0 1 8 4 Z"/>
    <path d="M8 4 H40 A3 3 0 0 1 43 7 V12.6 A3 3 0 0 1 40 15.6 H8 A3 3 0 0 1 5 12.6 V7 A3 3 0 0 1 8 4 Z"/>
    </g>
    <g data-part="c2">
    <path class="gap" d="M8 18.2 H40 A3 3 0 0 1 43 21.2 V26.8 A3 3 0 0 1 40 29.8 H8 A3 3 0 0 1 5 26.8 V21.2 A3 3 0 0 1 8 18.2 Z"/>
    <path d="M8 18.2 H40 A3 3 0 0 1 43 21.2 V26.8 A3 3 0 0 1 40 29.8 H8 A3 3 0 0 1 5 26.8 V21.2 A3 3 0 0 1 8 18.2 Z"/>
    </g>
    <g data-part="c3">
    <path class="gap" d="M8 32.4 H40 A3 3 0 0 1 43 35.4 V41 A3 3 0 0 1 40 44 H8 A3 3 0 0 1 5 41 V35.4 A3 3 0 0 1 8 32.4 Z"/>
    <path d="M8 32.4 H40 A3 3 0 0 1 43 35.4 V41 A3 3 0 0 1 40 44 H8 A3 3 0 0 1 5 41 V35.4 A3 3 0 0 1 8 32.4 Z"/>
    </g>`,
  line: `
    <g data-part="c1">
    <path class="s" d="M8 4 H40 A3 3 0 0 1 43 7 V12.6 A3 3 0 0 1 40 15.6 H8 A3 3 0 0 1 5 12.6 V7 A3 3 0 0 1 8 4 Z"/>
    </g>
    <g data-part="c2">
    <path class="s" d="M8 18.2 H40 A3 3 0 0 1 43 21.2 V26.8 A3 3 0 0 1 40 29.8 H8 A3 3 0 0 1 5 26.8 V21.2 A3 3 0 0 1 8 18.2 Z"/>
    </g>
    <g data-part="c3">
    <path class="s" d="M8 32.4 H40 A3 3 0 0 1 43 35.4 V41 A3 3 0 0 1 40 44 H8 A3 3 0 0 1 5 41 V35.4 A3 3 0 0 1 8 32.4 Z"/>
    </g>`,
  pen: { 1: [35.6, 6.7], 2: [48.8, 6.7] },
  parts: { c1: null, c2: null, c3: null },
  motion: [
    { verb: "slide", part: "c1", by: [3, 0], hold: 40, material: "switch", delay: 0, sfx: "rows" },
    { verb: "slide", part: "c2", by: [3, 0], hold: 40, sfx: "none", delay: 90 },
    { verb: "slide", part: "c3", by: [3, 0], hold: 40, sfx: "none", delay: 180 },
  ],
};
