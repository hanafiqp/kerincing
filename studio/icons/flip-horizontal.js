// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "flip-horizontal", label: "Flip horizontal", group: "Align & arrange", story: "Mirrors left to right", color: "#16B8C4", accent: "#4B5BD6",
  body: "paper", size: 0.5,
  glass: { front: ["a"], back: ["axis", "b"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="axis">
    <path class="sh" d="M23.9 3 H24.1 A2.1 2.1 0 0 1 26.2 5.1 V42.9 A2.1 2.1 0 0 1 24.1 45 H23.9 A2.1 2.1 0 0 1 21.8 42.9 V5.1 A2.1 2.1 0 0 1 23.9 3 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M23.9 3 H24.1 A2.1 2.1 0 0 1 26.2 5.1 V42.9 A2.1 2.1 0 0 1 24.1 45 H23.9 A2.1 2.1 0 0 1 21.8 42.9 V5.1 A2.1 2.1 0 0 1 23.9 3 Z" fill="#4B5BD6"/>
    </g>
    <g data-part="a">
    <path class="sh" d="M19 9 L5 37 A2.4 2.4 0 0 0 7.2 40.6 H17 A2 2 0 0 0 19 38.6 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M19 9 L5 37 A2.4 2.4 0 0 0 7.2 40.6 H17 A2 2 0 0 0 19 38.6 Z" fill="#16B8C4"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M29 9 L43 37 A2.4 2.4 0 0 1 40.8 40.6 H31 A2 2 0 0 1 29 38.6 Z" fill="#a2a9ba" transform="translate(0 1.6)"/>
    <path d="M29 9 L43 37 A2.4 2.4 0 0 1 40.8 40.6 H31 A2 2 0 0 1 29 38.6 Z" fill="#D5DDEB"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="axis">
    <path class="gap" d="M23.9 3 H24.1 A2.1 2.1 0 0 1 26.2 5.1 V42.9 A2.1 2.1 0 0 1 24.1 45 H23.9 A2.1 2.1 0 0 1 21.8 42.9 V5.1 A2.1 2.1 0 0 1 23.9 3 Z"/>
    <path d="M23.9 3 H24.1 A2.1 2.1 0 0 1 26.2 5.1 V42.9 A2.1 2.1 0 0 1 24.1 45 H23.9 A2.1 2.1 0 0 1 21.8 42.9 V5.1 A2.1 2.1 0 0 1 23.9 3 Z"/>
    </g>
    <g data-part="a">
    <path class="gap" d="M19 9 L5 37 A2.4 2.4 0 0 0 7.2 40.6 H17 A2 2 0 0 0 19 38.6 Z"/>
    <path d="M19 9 L5 37 A2.4 2.4 0 0 0 7.2 40.6 H17 A2 2 0 0 0 19 38.6 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M29 9 L43 37 A2.4 2.4 0 0 1 40.8 40.6 H31 A2 2 0 0 1 29 38.6 Z"/>
    <path d="M29 9 L43 37 A2.4 2.4 0 0 1 40.8 40.6 H31 A2 2 0 0 1 29 38.6 Z"/>
    </g>`,
  line: `
    <g data-part="axis">
    <path class="s ac" d="M23.9 3 H24.1 A2.1 2.1 0 0 1 26.2 5.1 V42.9 A2.1 2.1 0 0 1 24.1 45 H23.9 A2.1 2.1 0 0 1 21.8 42.9 V5.1 A2.1 2.1 0 0 1 23.9 3 Z"/>
    </g>
    <g data-part="a">
    <path class="s" d="M19 9 L5 37 A2.4 2.4 0 0 0 7.2 40.6 H17 A2 2 0 0 0 19 38.6 Z"/>
    </g>
    <g data-part="b">
    <path class="s ac" d="M29 9 L43 37 A2.4 2.4 0 0 1 40.8 40.6 H31 A2 2 0 0 1 29 38.6 Z"/>
    </g>`,
  pen: { 0: "M24 4.3 L24 43.7", 1: [71, 6.2], 2: [13.4, 6.2] },
  parts: { axis: null, a: null, b: null },
  motion: [
    { verb: "slide", part: "a", by: [-3, 0], hold: 50, sfx: "same" },
    { verb: "slide", part: "b", by: [3, 0], hold: 50, sfx: "none", delay: 110 },
  ],
};
