// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "line-double", label: "Line double", group: "Borders & spacing", story: "Runs twice", color: "#8B6CFF",
  body: "ui", size: 0.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="a">
    <path class="sh" d="M6.6 14 H41.4 A3 3 0 0 1 44.4 17 V17.6 A3 3 0 0 1 41.4 20.6 H6.6 A3 3 0 0 1 3.6 17.6 V17 A3 3 0 0 1 6.6 14 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M6.6 14 H41.4 A3 3 0 0 1 44.4 17 V17.6 A3 3 0 0 1 41.4 20.6 H6.6 A3 3 0 0 1 3.6 17.6 V17 A3 3 0 0 1 6.6 14 Z" fill="#8B6CFF"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M6.6 27.4 H41.4 A3 3 0 0 1 44.4 30.4 V31 A3 3 0 0 1 41.4 34 H6.6 A3 3 0 0 1 3.6 31 V30.4 A3 3 0 0 1 6.6 27.4 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M6.6 27.4 H41.4 A3 3 0 0 1 44.4 30.4 V31 A3 3 0 0 1 41.4 34 H6.6 A3 3 0 0 1 3.6 31 V30.4 A3 3 0 0 1 6.6 27.4 Z" fill="#8B6CFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="a">
    <path class="gap" d="M6.6 14 H41.4 A3 3 0 0 1 44.4 17 V17.6 A3 3 0 0 1 41.4 20.6 H6.6 A3 3 0 0 1 3.6 17.6 V17 A3 3 0 0 1 6.6 14 Z"/>
    <path d="M6.6 14 H41.4 A3 3 0 0 1 44.4 17 V17.6 A3 3 0 0 1 41.4 20.6 H6.6 A3 3 0 0 1 3.6 17.6 V17 A3 3 0 0 1 6.6 14 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M6.6 27.4 H41.4 A3 3 0 0 1 44.4 30.4 V31 A3 3 0 0 1 41.4 34 H6.6 A3 3 0 0 1 3.6 31 V30.4 A3 3 0 0 1 6.6 27.4 Z"/>
    <path d="M6.6 27.4 H41.4 A3 3 0 0 1 44.4 30.4 V31 A3 3 0 0 1 41.4 34 H6.6 A3 3 0 0 1 3.6 31 V30.4 A3 3 0 0 1 6.6 27.4 Z"/>
    </g>`,
  line: `
    <g data-part="a">
    <path class="s" d="M6.6 14 H41.4 A3 3 0 0 1 44.4 17 V17.6 A3 3 0 0 1 41.4 20.6 H6.6 A3 3 0 0 1 3.6 17.6 V17 A3 3 0 0 1 6.6 14 Z"/>
    </g>
    <g data-part="b">
    <path class="s" d="M6.6 27.4 H41.4 A3 3 0 0 1 44.4 30.4 V31 A3 3 0 0 1 41.4 34 H6.6 A3 3 0 0 1 3.6 31 V30.4 A3 3 0 0 1 6.6 27.4 Z"/>
    </g>`,
  pen: { 0: "M43.1 17.3 L4.9 17.3", 1: "M43.1 30.7 L4.9 30.7" },
  parts: { a: null, b: null },
  motion: [
    { verb: "slide", part: "a", by: [3, 0], hold: 50, sfx: "pair" },
    { verb: "slide", part: "b", by: [3, 0], hold: 50, sfx: "none", delay: 90 },
  ],
};
