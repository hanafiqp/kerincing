// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tablets", label: "Tablets", group: "Medicine", story: "Two round pills", color: "#FF5C93", accent: "#4A90FF",
  body: "stone", size: 0.1,
  glass: { front: ["a"], back: ["b"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="a">
    <path class="sh" d="M4 17 A13 13 0 1 0 30 17 A13 13 0 1 0 4 17 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M4 17 A13 13 0 1 0 30 17 A13 13 0 1 0 4 17 Z" fill="#FF5C93"/>
    <path d="M23.08 10.92 L10.92 23.08" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M25 34.6 A9.6 9.6 0 1 0 44.2 34.6 A9.6 9.6 0 1 0 25 34.6 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M25 34.6 A9.6 9.6 0 1 0 44.2 34.6 A9.6 9.6 0 1 0 25 34.6 Z" fill="#4A90FF"/>
    <path d="M38.56 30.64 L30.78 38.42" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="a">
    <path class="gap" d="M4 17 A13 13 0 1 0 30 17 A13 13 0 1 0 4 17 Z"/>
    <path d="M4 17 A13 13 0 1 0 30 17 A13 13 0 1 0 4 17 Z"/>
    <path class="ko" d="M22.99 10.83 Q21.86 9.7 20.73 10.83 L10.83 20.73 Q9.7 21.86 10.83 22.99 L11.01 23.17 Q12.14 24.3 13.27 23.17 L23.17 13.27 Q24.3 12.14 23.17 11.01 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M25 34.6 A9.6 9.6 0 1 0 44.2 34.6 A9.6 9.6 0 1 0 25 34.6 Z"/>
    <path d="M25 34.6 A9.6 9.6 0 1 0 44.2 34.6 A9.6 9.6 0 1 0 25 34.6 Z"/>
    <path class="ko" d="M38.47 30.56 Q37.41 29.49 36.35 30.56 L30.7 36.21 Q29.64 37.27 30.7 38.33 L30.87 38.5 Q31.93 39.56 32.99 38.5 L38.64 32.85 Q39.71 31.79 38.64 30.73 Z"/>
    </g>`,
  line: `
    <g data-part="a">
    <path class="s" d="M4 17 A13 13 0 1 0 30 17 A13 13 0 1 0 4 17 Z"/>
    <path d="M23.08 10.92 L10.92 23.08"/>
    </g>
    <g data-part="b">
    <path class="s ac" d="M25 34.6 A9.6 9.6 0 1 0 44.2 34.6 A9.6 9.6 0 1 0 25 34.6 Z"/>
    <path d="M38.56 30.64 L30.78 38.42"/>
    </g>`,
  pen: { 0: [45.2, 6.1], 2: [33.2, 5.6] },
  parts: { a: null, b: null },
  motion: [
    { verb: "slide", part: "a", by: [-1.6, -2], hold: 50, sfx: "rattle" },
    { verb: "slide", part: "b", by: [2, 1.6], hold: 50, sfx: "none", delay: 80 },
  ],
};
