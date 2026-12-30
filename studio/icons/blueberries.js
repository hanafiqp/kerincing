// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "blueberries", label: "Blueberries", group: "Fruits & vegetables", story: "Bounce off each other", color: "#4B6BE0", accent: "#2FC274",
  body: "food", size: 0.1,
  glass: { front: ["a", "b", "c"], back: ["leaf"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="leaf">
    <path class="sh" d="M25 12 C26 6 31 3.4 38 4.4 C38 10 32.4 14 25 12 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M25 12 C26 6 31 3.4 38 4.4 C38 10 32.4 14 25 12 Z" fill="#2FC274"/>
    </g>
    <g data-part="a">
    <path class="sh" d="M4.2 24 A10.4 10.4 0 1 0 25 24 A10.4 10.4 0 1 0 4.2 24 Z" fill="#3c54b2" transform="translate(0 1.6)"/>
    <path d="M4.2 24 A10.4 10.4 0 1 0 25 24 A10.4 10.4 0 1 0 4.2 24 Z" fill="#4B6BE0"/>
    <circle cx="14.6" cy="21.6" r="2.8" fill="#3c54b2"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M23 23 A10.4 10.4 0 1 0 43.8 23 A10.4 10.4 0 1 0 23 23 Z" fill="#3c54b2" transform="translate(0 1.6)"/>
    <path d="M23 23 A10.4 10.4 0 1 0 43.8 23 A10.4 10.4 0 1 0 23 23 Z" fill="#4B6BE0"/>
    <circle cx="33.4" cy="20.6" r="2.8" fill="#3c54b2"/>
    </g>
    <g data-part="c">
    <path class="sh" d="M14.4 35 A9.6 9.6 0 1 0 33.6 35 A9.6 9.6 0 1 0 14.4 35 Z" fill="#3c54b2" transform="translate(0 1.6)"/>
    <path d="M14.4 35 A9.6 9.6 0 1 0 33.6 35 A9.6 9.6 0 1 0 14.4 35 Z" fill="#4B6BE0"/>
    <circle cx="24" cy="33.4" r="2.6" fill="#3c54b2"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="leaf">
    <path class="gap" d="M25 12 C26 6 31 3.4 38 4.4 C38 10 32.4 14 25 12 Z"/>
    <path d="M25 12 C26 6 31 3.4 38 4.4 C38 10 32.4 14 25 12 Z"/>
    </g>
    <g data-part="a">
    <path class="gap" d="M4.2 24 A10.4 10.4 0 1 0 25 24 A10.4 10.4 0 1 0 4.2 24 Z"/>
    <path d="M4.2 24 A10.4 10.4 0 1 0 25 24 A10.4 10.4 0 1 0 4.2 24 Z"/>
    <circle class="ko" cx="14.6" cy="21.6" r="2.8"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M23 23 A10.4 10.4 0 1 0 43.8 23 A10.4 10.4 0 1 0 23 23 Z"/>
    <path d="M23 23 A10.4 10.4 0 1 0 43.8 23 A10.4 10.4 0 1 0 23 23 Z"/>
    <circle class="ko" cx="33.4" cy="20.6" r="2.8"/>
    </g>
    <g data-part="c">
    <path class="gap" d="M14.4 35 A9.6 9.6 0 1 0 33.6 35 A9.6 9.6 0 1 0 14.4 35 Z"/>
    <path d="M14.4 35 A9.6 9.6 0 1 0 33.6 35 A9.6 9.6 0 1 0 14.4 35 Z"/>
    <circle class="ko" cx="24" cy="33.4" r="2.6"/>
    </g>`,
  line: `
    <g data-part="leaf">
    <path class="s ac" d="M25 12 C26 6 31 3.4 38 4.4 C38 10 32.4 14 25 12 Z"/>
    </g>
    <g data-part="a">
    <path class="s" d="M4.2 24 A10.4 10.4 0 1 0 25 24 A10.4 10.4 0 1 0 4.2 24 Z"/>
    <circle class="dot" cx="14.6" cy="21.6" r="2.38"/>
    </g>
    <g data-part="b">
    <path class="s" d="M23 23 A10.4 10.4 0 1 0 43.8 23 A10.4 10.4 0 1 0 23 23 Z"/>
    <circle class="dot" cx="33.4" cy="20.6" r="2.38"/>
    </g>
    <g data-part="c">
    <path class="s" d="M14.4 35 A9.6 9.6 0 1 0 33.6 35 A9.6 9.6 0 1 0 14.4 35 Z"/>
    <circle class="dot" cx="24" cy="33.4" r="2.21"/>
    </g>`,
  pen: { 0: "M35.76 4.21 L34.25 6 Q32.74 7.79 30.56 8.66 L25.82 10.54", 1: [45.2, 5.6], 3: [35.6, 5.6] },
  parts: { leaf: null, a: null, b: null, c: null },
  motion: [
    { verb: "slide", part: "a", by: [-2, 0], hold: 50, sfx: "pop" },
    { verb: "slide", part: "b", by: [2, 0], hold: 50, sfx: "none", delay: 60 },
    { verb: "slide", part: "c", by: [0, 2.4], hold: 50, sfx: "none", delay: 120 },
  ],
};
