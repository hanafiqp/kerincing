// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "align-objects-middle", label: "Align objects middle", group: "Align & arrange", story: "Blocks level out", color: "#16B8C4", accent: "#4B5BD6",
  body: "ui", size: 0.8,
  glass: { front: ["a", "b"], back: ["guide"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="guide">
    <path class="sh" d="M5.6 21 H42.4 A2.6 2.6 0 0 1 45 23.6 V24.4 A2.6 2.6 0 0 1 42.4 27 H5.6 A2.6 2.6 0 0 1 3 24.4 V23.6 A2.6 2.6 0 0 1 5.6 21 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M5.6 21 H42.4 A2.6 2.6 0 0 1 45 23.6 V24.4 A2.6 2.6 0 0 1 42.4 27 H5.6 A2.6 2.6 0 0 1 3 24.4 V23.6 A2.6 2.6 0 0 1 5.6 21 Z" fill="#4B5BD6"/>
    </g>
    <g data-part="a">
    <path class="sh" d="M11.4 4 H16.6 A3.4 3.4 0 0 1 20 7.4 V40.6 A3.4 3.4 0 0 1 16.6 44 H11.4 A3.4 3.4 0 0 1 8 40.6 V7.4 A3.4 3.4 0 0 1 11.4 4 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M11.4 4 H16.6 A3.4 3.4 0 0 1 20 7.4 V40.6 A3.4 3.4 0 0 1 16.6 44 H11.4 A3.4 3.4 0 0 1 8 40.6 V7.4 A3.4 3.4 0 0 1 11.4 4 Z" fill="#16B8C4"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M31.4 11 H36.6 A3.4 3.4 0 0 1 40 14.4 V33.6 A3.4 3.4 0 0 1 36.6 37 H31.4 A3.4 3.4 0 0 1 28 33.6 V14.4 A3.4 3.4 0 0 1 31.4 11 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M31.4 11 H36.6 A3.4 3.4 0 0 1 40 14.4 V33.6 A3.4 3.4 0 0 1 36.6 37 H31.4 A3.4 3.4 0 0 1 28 33.6 V14.4 A3.4 3.4 0 0 1 31.4 11 Z" fill="#16B8C4"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="guide">
    <path class="gap" d="M5.6 21 H42.4 A2.6 2.6 0 0 1 45 23.6 V24.4 A2.6 2.6 0 0 1 42.4 27 H5.6 A2.6 2.6 0 0 1 3 24.4 V23.6 A2.6 2.6 0 0 1 5.6 21 Z"/>
    <path d="M5.6 21 H42.4 A2.6 2.6 0 0 1 45 23.6 V24.4 A2.6 2.6 0 0 1 42.4 27 H5.6 A2.6 2.6 0 0 1 3 24.4 V23.6 A2.6 2.6 0 0 1 5.6 21 Z"/>
    </g>
    <g data-part="a">
    <path class="gap" d="M11.4 4 H16.6 A3.4 3.4 0 0 1 20 7.4 V40.6 A3.4 3.4 0 0 1 16.6 44 H11.4 A3.4 3.4 0 0 1 8 40.6 V7.4 A3.4 3.4 0 0 1 11.4 4 Z"/>
    <path d="M11.4 4 H16.6 A3.4 3.4 0 0 1 20 7.4 V40.6 A3.4 3.4 0 0 1 16.6 44 H11.4 A3.4 3.4 0 0 1 8 40.6 V7.4 A3.4 3.4 0 0 1 11.4 4 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M31.4 11 H36.6 A3.4 3.4 0 0 1 40 14.4 V33.6 A3.4 3.4 0 0 1 36.6 37 H31.4 A3.4 3.4 0 0 1 28 33.6 V14.4 A3.4 3.4 0 0 1 31.4 11 Z"/>
    <path d="M31.4 11 H36.6 A3.4 3.4 0 0 1 40 14.4 V33.6 A3.4 3.4 0 0 1 36.6 37 H31.4 A3.4 3.4 0 0 1 28 33.6 V14.4 A3.4 3.4 0 0 1 31.4 11 Z"/>
    </g>`,
  line: `
    <g data-part="guide">
    <path class="s ac" d="M5.6 21 H42.4 A2.6 2.6 0 0 1 45 23.6 V24.4 A2.6 2.6 0 0 1 42.4 27 H5.6 A2.6 2.6 0 0 1 3 24.4 V23.6 A2.6 2.6 0 0 1 5.6 21 Z"/>
    </g>
    <g data-part="a">
    <path class="s" d="M11.4 4 H16.6 A3.4 3.4 0 0 1 20 7.4 V40.6 A3.4 3.4 0 0 1 16.6 44 H11.4 A3.4 3.4 0 0 1 8 40.6 V7.4 A3.4 3.4 0 0 1 11.4 4 Z"/>
    </g>
    <g data-part="b">
    <path class="s" d="M31.4 11 H36.6 A3.4 3.4 0 0 1 40 14.4 V33.6 A3.4 3.4 0 0 1 36.6 37 H31.4 A3.4 3.4 0 0 1 28 33.6 V14.4 A3.4 3.4 0 0 1 31.4 11 Z"/>
    </g>`,
  pen: { 0: "M43.7 24 L4.3 24", 1: [12.2, 6.9], 2: [7.4, 6.2] },
  parts: { guide: null, a: null, b: null },
  motion: [
    { verb: "slide", part: "a", by: [0, -3], hold: 40, sfx: "latch" },
    { verb: "slide", part: "b", by: [0, 3], hold: 40, sfx: "none", delay: 90 },
  ],
};
