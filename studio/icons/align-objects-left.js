// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "align-objects-left", label: "Align objects left", group: "Align & arrange", story: "Blocks slide to the left edge", color: "#5B7CFF", accent: "#4B5BD6",
  body: "ui", size: 0.8,
  glass: { front: ["a", "b"], back: ["guide"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="guide">
    <path class="sh" d="M6.6 3 H7.4 A2.6 2.6 0 0 1 10 5.6 V42.4 A2.6 2.6 0 0 1 7.4 45 H6.6 A2.6 2.6 0 0 1 4 42.4 V5.6 A2.6 2.6 0 0 1 6.6 3 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M6.6 3 H7.4 A2.6 2.6 0 0 1 10 5.6 V42.4 A2.6 2.6 0 0 1 7.4 45 H6.6 A2.6 2.6 0 0 1 4 42.4 V5.6 A2.6 2.6 0 0 1 6.6 3 Z" fill="#4B5BD6"/>
    </g>
    <g data-part="a">
    <path class="sh" d="M16.4 9 H39.6 A3.4 3.4 0 0 1 43 12.4 V17.6 A3.4 3.4 0 0 1 39.6 21 H16.4 A3.4 3.4 0 0 1 13 17.6 V12.4 A3.4 3.4 0 0 1 16.4 9 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M16.4 9 H39.6 A3.4 3.4 0 0 1 43 12.4 V17.6 A3.4 3.4 0 0 1 39.6 21 H16.4 A3.4 3.4 0 0 1 13 17.6 V12.4 A3.4 3.4 0 0 1 16.4 9 Z" fill="#5B7CFF"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M16.4 27 H27.6 A3.4 3.4 0 0 1 31 30.4 V35.6 A3.4 3.4 0 0 1 27.6 39 H16.4 A3.4 3.4 0 0 1 13 35.6 V30.4 A3.4 3.4 0 0 1 16.4 27 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M16.4 27 H27.6 A3.4 3.4 0 0 1 31 30.4 V35.6 A3.4 3.4 0 0 1 27.6 39 H16.4 A3.4 3.4 0 0 1 13 35.6 V30.4 A3.4 3.4 0 0 1 16.4 27 Z" fill="#5B7CFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="guide">
    <path class="gap" d="M6.6 3 H7.4 A2.6 2.6 0 0 1 10 5.6 V42.4 A2.6 2.6 0 0 1 7.4 45 H6.6 A2.6 2.6 0 0 1 4 42.4 V5.6 A2.6 2.6 0 0 1 6.6 3 Z"/>
    <path d="M6.6 3 H7.4 A2.6 2.6 0 0 1 10 5.6 V42.4 A2.6 2.6 0 0 1 7.4 45 H6.6 A2.6 2.6 0 0 1 4 42.4 V5.6 A2.6 2.6 0 0 1 6.6 3 Z"/>
    </g>
    <g data-part="a">
    <path class="gap" d="M16.4 9 H39.6 A3.4 3.4 0 0 1 43 12.4 V17.6 A3.4 3.4 0 0 1 39.6 21 H16.4 A3.4 3.4 0 0 1 13 17.6 V12.4 A3.4 3.4 0 0 1 16.4 9 Z"/>
    <path d="M16.4 9 H39.6 A3.4 3.4 0 0 1 43 12.4 V17.6 A3.4 3.4 0 0 1 39.6 21 H16.4 A3.4 3.4 0 0 1 13 17.6 V12.4 A3.4 3.4 0 0 1 16.4 9 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M16.4 27 H27.6 A3.4 3.4 0 0 1 31 30.4 V35.6 A3.4 3.4 0 0 1 27.6 39 H16.4 A3.4 3.4 0 0 1 13 35.6 V30.4 A3.4 3.4 0 0 1 16.4 27 Z"/>
    <path d="M16.4 27 H27.6 A3.4 3.4 0 0 1 31 30.4 V35.6 A3.4 3.4 0 0 1 27.6 39 H16.4 A3.4 3.4 0 0 1 13 35.6 V30.4 A3.4 3.4 0 0 1 16.4 27 Z"/>
    </g>`,
  line: `
    <g data-part="guide">
    <path class="s ac" d="M6.6 3 H7.4 A2.6 2.6 0 0 1 10 5.6 V42.4 A2.6 2.6 0 0 1 7.4 45 H6.6 A2.6 2.6 0 0 1 4 42.4 V5.6 A2.6 2.6 0 0 1 6.6 3 Z"/>
    </g>
    <g data-part="a">
    <path class="s" d="M16.4 9 H39.6 A3.4 3.4 0 0 1 43 12.4 V17.6 A3.4 3.4 0 0 1 39.6 21 H16.4 A3.4 3.4 0 0 1 13 17.6 V12.4 A3.4 3.4 0 0 1 16.4 9 Z"/>
    </g>
    <g data-part="b">
    <path class="s" d="M16.4 27 H27.6 A3.4 3.4 0 0 1 31 30.4 V35.6 A3.4 3.4 0 0 1 27.6 39 H16.4 A3.4 3.4 0 0 1 13 35.6 V30.4 A3.4 3.4 0 0 1 16.4 27 Z"/>
    </g>`,
  pen: { 0: "M7 4.3 L7 43.7", 1: [15.2, 6.2], 2: [3.2, 6.2] },
  parts: { guide: null, a: null, b: null },
  motion: [
    { verb: "slide", part: "a", by: [-2.4, 0], hold: 40, material: "zip", sfx: "latch" },
    { verb: "slide", part: "b", by: [-2.4, 0], hold: 40, sfx: "none", delay: 90 },
  ],
};
