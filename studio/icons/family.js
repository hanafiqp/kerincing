// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "family", label: "Family", group: "People", story: "The family gathers", color: "#2FC274", accent: "#8B5CF6",
  body: "creature", size: 2,
  glass: { front: ["a"], back: ["b", "child"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="a">
    <path class="sh" d="M6 10 A6 6 0 1 0 18 10 A6 6 0 1 0 6 10 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M6 10 A6 6 0 1 0 18 10 A6 6 0 1 0 6 10 Z" fill="#2FC274"/>
    <path class="sh" d="M2.8 43.6 V29 A9.2 9.2 0 0 1 21 27 V43.6 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M2.8 43.6 V29 A9.2 9.2 0 0 1 21 27 V43.6 Z" fill="#2FC274"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M30 10 A6 6 0 1 0 42 10 A6 6 0 1 0 30 10 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M30 10 A6 6 0 1 0 42 10 A6 6 0 1 0 30 10 Z" fill="#8B5CF6"/>
    <path class="sh" d="M45.2 43.6 V29 A9.2 9.2 0 0 0 27 27 V43.6 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M45.2 43.6 V29 A9.2 9.2 0 0 0 27 27 V43.6 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="child">
    <path class="sh" d="M19 25 A5 5 0 1 0 29 25 A5 5 0 1 0 19 25 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M19 25 A5 5 0 1 0 29 25 A5 5 0 1 0 19 25 Z" fill="#8B5CF6"/>
    <path class="sh" d="M16.4 44.4 V39.6 A7.6 7.6 0 0 1 31.6 39.6 V44.4 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M16.4 44.4 V39.6 A7.6 7.6 0 0 1 31.6 39.6 V44.4 Z" fill="#8B5CF6"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="a">
    <path class="gap" d="M6 10 A6 6 0 1 0 18 10 A6 6 0 1 0 6 10 Z"/>
    <path d="M6 10 A6 6 0 1 0 18 10 A6 6 0 1 0 6 10 Z"/>
    <path class="gap" d="M2.8 43.6 V29 A9.2 9.2 0 0 1 21 27 V43.6 Z"/>
    <path d="M2.8 43.6 V29 A9.2 9.2 0 0 1 21 27 V43.6 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M30 10 A6 6 0 1 0 42 10 A6 6 0 1 0 30 10 Z"/>
    <path d="M30 10 A6 6 0 1 0 42 10 A6 6 0 1 0 30 10 Z"/>
    <path class="gap" d="M45.2 43.6 V29 A9.2 9.2 0 0 0 27 27 V43.6 Z"/>
    <path d="M45.2 43.6 V29 A9.2 9.2 0 0 0 27 27 V43.6 Z"/>
    </g>
    <g data-part="child">
    <path class="gap" d="M19 25 A5 5 0 1 0 29 25 A5 5 0 1 0 19 25 Z"/>
    <path d="M19 25 A5 5 0 1 0 29 25 A5 5 0 1 0 19 25 Z"/>
    <path class="gap" d="M16.4 44.4 V39.6 A7.6 7.6 0 0 1 31.6 39.6 V44.4 Z"/>
    <path d="M16.4 44.4 V39.6 A7.6 7.6 0 0 1 31.6 39.6 V44.4 Z"/>
    </g>`,
  line: `
    <g data-part="a">
    <path class="s" d="M6 10 A6 6 0 1 0 18 10 A6 6 0 1 0 6 10 Z"/>
    <path class="s" d="M2.8 43.6 V29 A9.2 9.2 0 0 1 21 27 V43.6 Z"/>
    </g>
    <g data-part="b">
    <path class="s ac" d="M30 10 A6 6 0 1 0 42 10 A6 6 0 1 0 30 10 Z"/>
    <path class="s ac" d="M45.2 43.6 V29 A9.2 9.2 0 0 0 27 27 V43.6 Z"/>
    </g>
    <g data-part="child">
    <path class="s ac" d="M19 25 A5 5 0 1 0 29 25 A5 5 0 1 0 19 25 Z"/>
    <path class="s ac" d="M16.4 44.4 V39.6 A7.6 7.6 0 0 1 31.6 39.6 V44.4 Z"/>
    </g>`,
  pen: { 1: [26.6, 6.2], 3: [15.8, 6.2] },
  parts: { a: null, b: null, child: null },
  motion: [
    { verb: "slide", part: "a", by: [1.4, 0], hold: 50, sfx: "count" },
    { verb: "slide", part: "b", by: [-1.4, 0], hold: 50, sfx: "none" },
    { verb: "slide", part: "child", by: [0, -3], hold: 50, sfx: "none", delay: 110 },
  ],
};
