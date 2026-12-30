// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "rows-4", label: "Rows 4", group: "Layout", story: "Four rows shift in turn", color: "#8B6CFF",
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="c1">
    <path class="sh" d="M8 4 H40 A3 3 0 0 1 43 7 V9.4 A3 3 0 0 1 40 12.4 H8 A3 3 0 0 1 5 9.4 V7 A3 3 0 0 1 8 4 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M8 4 H40 A3 3 0 0 1 43 7 V9.4 A3 3 0 0 1 40 12.4 H8 A3 3 0 0 1 5 9.4 V7 A3 3 0 0 1 8 4 Z" fill="#8B6CFF"/>
    </g>
    <g data-part="c2">
    <path class="sh" d="M8 14.53 H40 A3 3 0 0 1 43 17.53 V19.93 A3 3 0 0 1 40 22.93 H8 A3 3 0 0 1 5 19.93 V17.53 A3 3 0 0 1 8 14.53 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M8 14.53 H40 A3 3 0 0 1 43 17.53 V19.93 A3 3 0 0 1 40 22.93 H8 A3 3 0 0 1 5 19.93 V17.53 A3 3 0 0 1 8 14.53 Z" fill="#8B6CFF"/>
    </g>
    <g data-part="c3">
    <path class="sh" d="M8 25.07 H40 A3 3 0 0 1 43 28.07 V30.47 A3 3 0 0 1 40 33.47 H8 A3 3 0 0 1 5 30.47 V28.07 A3 3 0 0 1 8 25.07 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M8 25.07 H40 A3 3 0 0 1 43 28.07 V30.47 A3 3 0 0 1 40 33.47 H8 A3 3 0 0 1 5 30.47 V28.07 A3 3 0 0 1 8 25.07 Z" fill="#8B6CFF"/>
    </g>
    <g data-part="c4">
    <path class="sh" d="M8 35.6 H40 A3 3 0 0 1 43 38.6 V41 A3 3 0 0 1 40 44 H8 A3 3 0 0 1 5 41 V38.6 A3 3 0 0 1 8 35.6 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M8 35.6 H40 A3 3 0 0 1 43 38.6 V41 A3 3 0 0 1 40 44 H8 A3 3 0 0 1 5 41 V38.6 A3 3 0 0 1 8 35.6 Z" fill="#8B6CFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="c1">
    <path class="gap" d="M8 4 H40 A3 3 0 0 1 43 7 V9.4 A3 3 0 0 1 40 12.4 H8 A3 3 0 0 1 5 9.4 V7 A3 3 0 0 1 8 4 Z"/>
    <path d="M8 4 H40 A3 3 0 0 1 43 7 V9.4 A3 3 0 0 1 40 12.4 H8 A3 3 0 0 1 5 9.4 V7 A3 3 0 0 1 8 4 Z"/>
    </g>
    <g data-part="c2">
    <path class="gap" d="M8 14.53 H40 A3 3 0 0 1 43 17.53 V19.93 A3 3 0 0 1 40 22.93 H8 A3 3 0 0 1 5 19.93 V17.53 A3 3 0 0 1 8 14.53 Z"/>
    <path d="M8 14.53 H40 A3 3 0 0 1 43 17.53 V19.93 A3 3 0 0 1 40 22.93 H8 A3 3 0 0 1 5 19.93 V17.53 A3 3 0 0 1 8 14.53 Z"/>
    </g>
    <g data-part="c3">
    <path class="gap" d="M8 25.07 H40 A3 3 0 0 1 43 28.07 V30.47 A3 3 0 0 1 40 33.47 H8 A3 3 0 0 1 5 30.47 V28.07 A3 3 0 0 1 8 25.07 Z"/>
    <path d="M8 25.07 H40 A3 3 0 0 1 43 28.07 V30.47 A3 3 0 0 1 40 33.47 H8 A3 3 0 0 1 5 30.47 V28.07 A3 3 0 0 1 8 25.07 Z"/>
    </g>
    <g data-part="c4">
    <path class="gap" d="M8 35.6 H40 A3 3 0 0 1 43 38.6 V41 A3 3 0 0 1 40 44 H8 A3 3 0 0 1 5 41 V38.6 A3 3 0 0 1 8 35.6 Z"/>
    <path d="M8 35.6 H40 A3 3 0 0 1 43 38.6 V41 A3 3 0 0 1 40 44 H8 A3 3 0 0 1 5 41 V38.6 A3 3 0 0 1 8 35.6 Z"/>
    </g>`,
  line: `
    <g data-part="c1">
    <path class="s" d="M8 4 H40 A3 3 0 0 1 43 7 V9.4 A3 3 0 0 1 40 12.4 H8 A3 3 0 0 1 5 9.4 V7 A3 3 0 0 1 8 4 Z"/>
    </g>
    <g data-part="c2">
    <path class="s" d="M8 14.53 H40 A3 3 0 0 1 43 17.53 V19.93 A3 3 0 0 1 40 22.93 H8 A3 3 0 0 1 5 19.93 V17.53 A3 3 0 0 1 8 14.53 Z"/>
    </g>
    <g data-part="c3">
    <path class="s" d="M8 25.07 H40 A3 3 0 0 1 43 28.07 V30.47 A3 3 0 0 1 40 33.47 H8 A3 3 0 0 1 5 30.47 V28.07 A3 3 0 0 1 8 25.07 Z"/>
    </g>
    <g data-part="c4">
    <path class="s" d="M8 35.6 H40 A3 3 0 0 1 43 38.6 V41 A3 3 0 0 1 40 44 H8 A3 3 0 0 1 5 41 V38.6 A3 3 0 0 1 8 35.6 Z"/>
    </g>`,
  pen: { 0: [23.6, 6.4], 3: [45.8, 6.4] },
  parts: { c1: null, c2: null, c3: null, c4: null },
  motion: [
    { verb: "slide", part: "c1", by: [3, 0], hold: 40, material: "stapler", delay: 0, sfx: "rows" },
    { verb: "slide", part: "c2", by: [3, 0], hold: 40, sfx: "none", delay: 90 },
    { verb: "slide", part: "c3", by: [3, 0], hold: 40, sfx: "none", delay: 180 },
    { verb: "slide", part: "c4", by: [3, 0], hold: 40, sfx: "none", delay: 270 },
  ],
};
