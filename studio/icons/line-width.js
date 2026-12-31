// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "line-width", label: "Line width", group: "Borders & spacing", story: "Gets thicker line by line", color: "#FF6FA5",
  body: "ui", size: 0.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="a">
    <path class="sh" d="M5.8 5 H42.2 A1.8 1.8 0 0 1 44 6.8 V6.8 A1.8 1.8 0 0 1 42.2 8.6 H5.8 A1.8 1.8 0 0 1 4 6.8 V6.8 A1.8 1.8 0 0 1 5.8 5 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M5.8 5 H42.2 A1.8 1.8 0 0 1 44 6.8 V6.8 A1.8 1.8 0 0 1 42.2 8.6 H5.8 A1.8 1.8 0 0 1 4 6.8 V6.8 A1.8 1.8 0 0 1 5.8 5 Z" fill="#FF6FA5"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M7 14 H41 A3 3 0 0 1 44 17 V18 A3 3 0 0 1 41 21 H7 A3 3 0 0 1 4 18 V17 A3 3 0 0 1 7 14 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M7 14 H41 A3 3 0 0 1 44 17 V18 A3 3 0 0 1 41 21 H7 A3 3 0 0 1 4 18 V17 A3 3 0 0 1 7 14 Z" fill="#FF6FA5"/>
    </g>
    <g data-part="c">
    <path class="sh" d="M8 27 H40 A4 4 0 0 1 44 31 V38 A4 4 0 0 1 40 42 H8 A4 4 0 0 1 4 38 V31 A4 4 0 0 1 8 27 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M8 27 H40 A4 4 0 0 1 44 31 V38 A4 4 0 0 1 40 42 H8 A4 4 0 0 1 4 38 V31 A4 4 0 0 1 8 27 Z" fill="#FF6FA5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="a">
    <path class="gap" d="M5.8 5 H42.2 A1.8 1.8 0 0 1 44 6.8 V6.8 A1.8 1.8 0 0 1 42.2 8.6 H5.8 A1.8 1.8 0 0 1 4 6.8 V6.8 A1.8 1.8 0 0 1 5.8 5 Z"/>
    <path d="M5.8 5 H42.2 A1.8 1.8 0 0 1 44 6.8 V6.8 A1.8 1.8 0 0 1 42.2 8.6 H5.8 A1.8 1.8 0 0 1 4 6.8 V6.8 A1.8 1.8 0 0 1 5.8 5 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M7 14 H41 A3 3 0 0 1 44 17 V18 A3 3 0 0 1 41 21 H7 A3 3 0 0 1 4 18 V17 A3 3 0 0 1 7 14 Z"/>
    <path d="M7 14 H41 A3 3 0 0 1 44 17 V18 A3 3 0 0 1 41 21 H7 A3 3 0 0 1 4 18 V17 A3 3 0 0 1 7 14 Z"/>
    </g>
    <g data-part="c">
    <path class="gap" d="M8 27 H40 A4 4 0 0 1 44 31 V38 A4 4 0 0 1 40 42 H8 A4 4 0 0 1 4 38 V31 A4 4 0 0 1 8 27 Z"/>
    <path d="M8 27 H40 A4 4 0 0 1 44 31 V38 A4 4 0 0 1 40 42 H8 A4 4 0 0 1 4 38 V31 A4 4 0 0 1 8 27 Z"/>
    </g>`,
  line: `
    <g data-part="a">
    <path class="s" d="M5.8 5 H42.2 A1.8 1.8 0 0 1 44 6.8 V6.8 A1.8 1.8 0 0 1 42.2 8.6 H5.8 A1.8 1.8 0 0 1 4 6.8 V6.8 A1.8 1.8 0 0 1 5.8 5 Z"/>
    </g>
    <g data-part="b">
    <path class="s" d="M7 14 H41 A3 3 0 0 1 44 17 V18 A3 3 0 0 1 41 21 H7 A3 3 0 0 1 4 18 V17 A3 3 0 0 1 7 14 Z"/>
    </g>
    <g data-part="c">
    <path class="s" d="M8 27 H40 A4 4 0 0 1 44 31 V38 A4 4 0 0 1 40 42 H8 A4 4 0 0 1 4 38 V31 A4 4 0 0 1 8 27 Z"/>
    </g>`,
  pen: { 0: "M42.7 6.8 L5.3 6.8", 1: "M42.7 17.5 L5.3 17.5", 2: [23, 7.2] },
  parts: { a: null, b: null, c: null },
  motion: [
    { verb: "slide", part: "a", by: [3, 0], hold: 40, sfx: "grow", delay: 0 },
    { verb: "slide", part: "b", by: [3, 0], hold: 40, sfx: "none", delay: 90 },
    { verb: "slide", part: "c", by: [3, 0], hold: 40, sfx: "none", delay: 180 },
  ],
};
