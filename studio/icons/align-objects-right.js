// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "align-objects-right", label: "Align objects right", group: "Align & arrange", story: "Blocks slide to the right edge", color: "#2FC274", accent: "#4B5BD6",
  body: "ui", size: 0.8,
  glass: { front: ["a", "b"], back: ["guide"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="guide">
    <path class="sh" d="M40.6 3 H41.4 A2.6 2.6 0 0 1 44 5.6 V42.4 A2.6 2.6 0 0 1 41.4 45 H40.6 A2.6 2.6 0 0 1 38 42.4 V5.6 A2.6 2.6 0 0 1 40.6 3 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M40.6 3 H41.4 A2.6 2.6 0 0 1 44 5.6 V42.4 A2.6 2.6 0 0 1 41.4 45 H40.6 A2.6 2.6 0 0 1 38 42.4 V5.6 A2.6 2.6 0 0 1 40.6 3 Z" fill="#4B5BD6"/>
    </g>
    <g data-part="a">
    <path class="sh" d="M8.4 9 H31.6 A3.4 3.4 0 0 1 35 12.4 V17.6 A3.4 3.4 0 0 1 31.6 21 H8.4 A3.4 3.4 0 0 1 5 17.6 V12.4 A3.4 3.4 0 0 1 8.4 9 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M8.4 9 H31.6 A3.4 3.4 0 0 1 35 12.4 V17.6 A3.4 3.4 0 0 1 31.6 21 H8.4 A3.4 3.4 0 0 1 5 17.6 V12.4 A3.4 3.4 0 0 1 8.4 9 Z" fill="#2FC274"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M20.4 27 H31.6 A3.4 3.4 0 0 1 35 30.4 V35.6 A3.4 3.4 0 0 1 31.6 39 H20.4 A3.4 3.4 0 0 1 17 35.6 V30.4 A3.4 3.4 0 0 1 20.4 27 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M20.4 27 H31.6 A3.4 3.4 0 0 1 35 30.4 V35.6 A3.4 3.4 0 0 1 31.6 39 H20.4 A3.4 3.4 0 0 1 17 35.6 V30.4 A3.4 3.4 0 0 1 20.4 27 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="guide">
    <path class="gap" d="M40.6 3 H41.4 A2.6 2.6 0 0 1 44 5.6 V42.4 A2.6 2.6 0 0 1 41.4 45 H40.6 A2.6 2.6 0 0 1 38 42.4 V5.6 A2.6 2.6 0 0 1 40.6 3 Z"/>
    <path d="M40.6 3 H41.4 A2.6 2.6 0 0 1 44 5.6 V42.4 A2.6 2.6 0 0 1 41.4 45 H40.6 A2.6 2.6 0 0 1 38 42.4 V5.6 A2.6 2.6 0 0 1 40.6 3 Z"/>
    </g>
    <g data-part="a">
    <path class="gap" d="M8.4 9 H31.6 A3.4 3.4 0 0 1 35 12.4 V17.6 A3.4 3.4 0 0 1 31.6 21 H8.4 A3.4 3.4 0 0 1 5 17.6 V12.4 A3.4 3.4 0 0 1 8.4 9 Z"/>
    <path d="M8.4 9 H31.6 A3.4 3.4 0 0 1 35 12.4 V17.6 A3.4 3.4 0 0 1 31.6 21 H8.4 A3.4 3.4 0 0 1 5 17.6 V12.4 A3.4 3.4 0 0 1 8.4 9 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M20.4 27 H31.6 A3.4 3.4 0 0 1 35 30.4 V35.6 A3.4 3.4 0 0 1 31.6 39 H20.4 A3.4 3.4 0 0 1 17 35.6 V30.4 A3.4 3.4 0 0 1 20.4 27 Z"/>
    <path d="M20.4 27 H31.6 A3.4 3.4 0 0 1 35 30.4 V35.6 A3.4 3.4 0 0 1 31.6 39 H20.4 A3.4 3.4 0 0 1 17 35.6 V30.4 A3.4 3.4 0 0 1 20.4 27 Z"/>
    </g>`,
  line: `
    <g data-part="guide">
    <path class="s ac" d="M40.6 3 H41.4 A2.6 2.6 0 0 1 44 5.6 V42.4 A2.6 2.6 0 0 1 41.4 45 H40.6 A2.6 2.6 0 0 1 38 42.4 V5.6 A2.6 2.6 0 0 1 40.6 3 Z"/>
    </g>
    <g data-part="a">
    <path class="s" d="M8.4 9 H31.6 A3.4 3.4 0 0 1 35 12.4 V17.6 A3.4 3.4 0 0 1 31.6 21 H8.4 A3.4 3.4 0 0 1 5 17.6 V12.4 A3.4 3.4 0 0 1 8.4 9 Z"/>
    </g>
    <g data-part="b">
    <path class="s" d="M20.4 27 H31.6 A3.4 3.4 0 0 1 35 30.4 V35.6 A3.4 3.4 0 0 1 31.6 39 H20.4 A3.4 3.4 0 0 1 17 35.6 V30.4 A3.4 3.4 0 0 1 20.4 27 Z"/>
    </g>`,
  pen: { 0: "M41 4.3 L41 43.7", 1: [15.2, 6.2], 2: [3.2, 6.2] },
  parts: { guide: null, a: null, b: null },
  motion: [
    { verb: "slide", part: "a", by: [2.4, 0], hold: 40, material: "drawer", sfx: "latch" },
    { verb: "slide", part: "b", by: [2.4, 0], hold: 40, sfx: "none", delay: 90 },
  ],
};
