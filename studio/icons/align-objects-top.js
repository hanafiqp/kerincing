// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "align-objects-top", label: "Align objects top", group: "Align & arrange", story: "Blocks jump to the top", color: "#FF8F4A", accent: "#4B5BD6",
  body: "ui", size: 0.8,
  glass: { front: ["a", "b"], back: ["guide"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="guide">
    <path class="sh" d="M5.6 4 H42.4 A2.6 2.6 0 0 1 45 6.6 V7.4 A2.6 2.6 0 0 1 42.4 10 H5.6 A2.6 2.6 0 0 1 3 7.4 V6.6 A2.6 2.6 0 0 1 5.6 4 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M5.6 4 H42.4 A2.6 2.6 0 0 1 45 6.6 V7.4 A2.6 2.6 0 0 1 42.4 10 H5.6 A2.6 2.6 0 0 1 3 7.4 V6.6 A2.6 2.6 0 0 1 5.6 4 Z" fill="#4B5BD6"/>
    </g>
    <g data-part="a">
    <path class="sh" d="M12.4 13 H17.6 A3.4 3.4 0 0 1 21 16.4 V39.6 A3.4 3.4 0 0 1 17.6 43 H12.4 A3.4 3.4 0 0 1 9 39.6 V16.4 A3.4 3.4 0 0 1 12.4 13 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M12.4 13 H17.6 A3.4 3.4 0 0 1 21 16.4 V39.6 A3.4 3.4 0 0 1 17.6 43 H12.4 A3.4 3.4 0 0 1 9 39.6 V16.4 A3.4 3.4 0 0 1 12.4 13 Z" fill="#FF8F4A"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M30.4 13 H35.6 A3.4 3.4 0 0 1 39 16.4 V27.6 A3.4 3.4 0 0 1 35.6 31 H30.4 A3.4 3.4 0 0 1 27 27.6 V16.4 A3.4 3.4 0 0 1 30.4 13 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M30.4 13 H35.6 A3.4 3.4 0 0 1 39 16.4 V27.6 A3.4 3.4 0 0 1 35.6 31 H30.4 A3.4 3.4 0 0 1 27 27.6 V16.4 A3.4 3.4 0 0 1 30.4 13 Z" fill="#FF8F4A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="guide">
    <path class="gap" d="M5.6 4 H42.4 A2.6 2.6 0 0 1 45 6.6 V7.4 A2.6 2.6 0 0 1 42.4 10 H5.6 A2.6 2.6 0 0 1 3 7.4 V6.6 A2.6 2.6 0 0 1 5.6 4 Z"/>
    <path d="M5.6 4 H42.4 A2.6 2.6 0 0 1 45 6.6 V7.4 A2.6 2.6 0 0 1 42.4 10 H5.6 A2.6 2.6 0 0 1 3 7.4 V6.6 A2.6 2.6 0 0 1 5.6 4 Z"/>
    </g>
    <g data-part="a">
    <path class="gap" d="M12.4 13 H17.6 A3.4 3.4 0 0 1 21 16.4 V39.6 A3.4 3.4 0 0 1 17.6 43 H12.4 A3.4 3.4 0 0 1 9 39.6 V16.4 A3.4 3.4 0 0 1 12.4 13 Z"/>
    <path d="M12.4 13 H17.6 A3.4 3.4 0 0 1 21 16.4 V39.6 A3.4 3.4 0 0 1 17.6 43 H12.4 A3.4 3.4 0 0 1 9 39.6 V16.4 A3.4 3.4 0 0 1 12.4 13 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M30.4 13 H35.6 A3.4 3.4 0 0 1 39 16.4 V27.6 A3.4 3.4 0 0 1 35.6 31 H30.4 A3.4 3.4 0 0 1 27 27.6 V16.4 A3.4 3.4 0 0 1 30.4 13 Z"/>
    <path d="M30.4 13 H35.6 A3.4 3.4 0 0 1 39 16.4 V27.6 A3.4 3.4 0 0 1 35.6 31 H30.4 A3.4 3.4 0 0 1 27 27.6 V16.4 A3.4 3.4 0 0 1 30.4 13 Z"/>
    </g>`,
  line: `
    <g data-part="guide">
    <path class="s ac" d="M5.6 4 H42.4 A2.6 2.6 0 0 1 45 6.6 V7.4 A2.6 2.6 0 0 1 42.4 10 H5.6 A2.6 2.6 0 0 1 3 7.4 V6.6 A2.6 2.6 0 0 1 5.6 4 Z"/>
    </g>
    <g data-part="a">
    <path class="s" d="M12.4 13 H17.6 A3.4 3.4 0 0 1 21 16.4 V39.6 A3.4 3.4 0 0 1 17.6 43 H12.4 A3.4 3.4 0 0 1 9 39.6 V16.4 A3.4 3.4 0 0 1 12.4 13 Z"/>
    </g>
    <g data-part="b">
    <path class="s" d="M30.4 13 H35.6 A3.4 3.4 0 0 1 39 16.4 V27.6 A3.4 3.4 0 0 1 35.6 31 H30.4 A3.4 3.4 0 0 1 27 27.6 V16.4 A3.4 3.4 0 0 1 30.4 13 Z"/>
    </g>`,
  pen: { 0: "M43.7 7 L4.3 7", 1: [12.2, 6.2], 2: [12.2, 6.2] },
  parts: { guide: null, a: null, b: null },
  motion: [
    { verb: "slide", part: "a", by: [0, -2.4], hold: 40, sfx: "latch" },
    { verb: "slide", part: "b", by: [0, -2.4], hold: 40, sfx: "none", delay: 90 },
  ],
};
