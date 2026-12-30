// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "flip-vertical", label: "Flip vertical", group: "Align & arrange", story: "Mirrors top to bottom", color: "#FFB52E", accent: "#4B5BD6",
  body: "paper", size: 0.5,
  glass: { front: ["a"], back: ["axis", "b"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="axis">
    <path class="sh" d="M5.4 21.4 H42.6 A2.4 2.4 0 0 1 45 23.8 V24.2 A2.4 2.4 0 0 1 42.6 26.6 H5.4 A2.4 2.4 0 0 1 3 24.2 V23.8 A2.4 2.4 0 0 1 5.4 21.4 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M5.4 21.4 H42.6 A2.4 2.4 0 0 1 45 23.8 V24.2 A2.4 2.4 0 0 1 42.6 26.6 H5.4 A2.4 2.4 0 0 1 3 24.2 V23.8 A2.4 2.4 0 0 1 5.4 21.4 Z" fill="#4B5BD6"/>
    </g>
    <g data-part="a">
    <path class="sh" d="M9 19 L37 5 A2.4 2.4 0 0 1 40.6 7.2 V17 A2 2 0 0 1 38.6 19 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M9 19 L37 5 A2.4 2.4 0 0 1 40.6 7.2 V17 A2 2 0 0 1 38.6 19 Z" fill="#FFB52E"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M9 29 L37 43 A2.4 2.4 0 0 0 40.6 40.8 V31 A2 2 0 0 0 38.6 29 Z" fill="#a2a9ba" transform="translate(0 1.6)"/>
    <path d="M9 29 L37 43 A2.4 2.4 0 0 0 40.6 40.8 V31 A2 2 0 0 0 38.6 29 Z" fill="#D5DDEB"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="axis">
    <path class="gap" d="M5.4 21.4 H42.6 A2.4 2.4 0 0 1 45 23.8 V24.2 A2.4 2.4 0 0 1 42.6 26.6 H5.4 A2.4 2.4 0 0 1 3 24.2 V23.8 A2.4 2.4 0 0 1 5.4 21.4 Z"/>
    <path d="M5.4 21.4 H42.6 A2.4 2.4 0 0 1 45 23.8 V24.2 A2.4 2.4 0 0 1 42.6 26.6 H5.4 A2.4 2.4 0 0 1 3 24.2 V23.8 A2.4 2.4 0 0 1 5.4 21.4 Z"/>
    </g>
    <g data-part="a">
    <path class="gap" d="M9 19 L37 5 A2.4 2.4 0 0 1 40.6 7.2 V17 A2 2 0 0 1 38.6 19 Z"/>
    <path d="M9 19 L37 5 A2.4 2.4 0 0 1 40.6 7.2 V17 A2 2 0 0 1 38.6 19 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M9 29 L37 43 A2.4 2.4 0 0 0 40.6 40.8 V31 A2 2 0 0 0 38.6 29 Z"/>
    <path d="M9 29 L37 43 A2.4 2.4 0 0 0 40.6 40.8 V31 A2 2 0 0 0 38.6 29 Z"/>
    </g>`,
  line: `
    <g data-part="axis">
    <path class="s ac" d="M5.4 21.4 H42.6 A2.4 2.4 0 0 1 45 23.8 V24.2 A2.4 2.4 0 0 1 42.6 26.6 H5.4 A2.4 2.4 0 0 1 3 24.2 V23.8 A2.4 2.4 0 0 1 5.4 21.4 Z"/>
    </g>
    <g data-part="a">
    <path class="s" d="M9 19 L37 5 A2.4 2.4 0 0 1 40.6 7.2 V17 A2 2 0 0 1 38.6 19 Z"/>
    </g>
    <g data-part="b">
    <path class="s ac" d="M9 29 L37 43 A2.4 2.4 0 0 0 40.6 40.8 V31 A2 2 0 0 0 38.6 29 Z"/>
    </g>`,
  pen: { 0: "M43.7 24 L4.3 24", 1: [23.6, 5.9], 2: [38.6, 5.9] },
  parts: { axis: null, a: null, b: null },
  motion: [
    { verb: "slide", part: "a", by: [0, -3], hold: 50, sfx: "same" },
    { verb: "slide", part: "b", by: [0, 3], hold: 50, sfx: "none", delay: 110 },
  ],
};
