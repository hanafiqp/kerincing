// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cucumber", label: "Cucumber", group: "Fruits & vegetables", story: "Rolls and slices", color: "#3FA85A", accent: "#8FDB4A",
  body: "food", size: 0.3,
  glass: { front: ["long"], back: ["slice"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="long">
    <path class="sh" d="M37.65 6.84 L37.65 6.84 A8.4 8.4 42 0 1 38.27 18.7 L24.09 34.46 A8.4 8.4 42 0 1 12.22 35.08 L12.22 35.08 A8.4 8.4 42 0 1 11.6 23.22 L25.79 7.46 A8.4 8.4 42 0 1 37.65 6.84 Z" fill="#33824f" transform="translate(0 1.6)"/>
    <path d="M37.65 6.84 L37.65 6.84 A8.4 8.4 42 0 1 38.27 18.7 L24.09 34.46 A8.4 8.4 42 0 1 12.22 35.08 L12.22 35.08 A8.4 8.4 42 0 1 11.6 23.22 L25.79 7.46 A8.4 8.4 42 0 1 37.65 6.84 Z" fill="#3FA85A"/>
    <path d="M30.25 11.48 L18.2 24.85" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="slice">
    <path class="sh" d="M25.4 35 A9.6 9.6 0 1 0 44.6 35 A9.6 9.6 0 1 0 25.4 35 Z" fill="#6ea743" transform="translate(0 1.6)"/>
    <path d="M25.4 35 A9.6 9.6 0 1 0 44.6 35 A9.6 9.6 0 1 0 25.4 35 Z" fill="#8FDB4A"/>
    <circle cx="33" cy="32.4" r="1.4" fill="#6ea743"/>
    <circle cx="37.4" cy="34" r="1.4" fill="#6ea743"/>
    <circle cx="34" cy="37.6" r="1.4" fill="#6ea743"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="long">
    <path class="gap" d="M37.65 6.84 L37.65 6.84 A8.4 8.4 42 0 1 38.27 18.7 L24.09 34.46 A8.4 8.4 42 0 1 12.22 35.08 L12.22 35.08 A8.4 8.4 42 0 1 11.6 23.22 L25.79 7.46 A8.4 8.4 42 0 1 37.65 6.84 Z"/>
    <path d="M37.65 6.84 L37.65 6.84 A8.4 8.4 42 0 1 38.27 18.7 L24.09 34.46 A8.4 8.4 42 0 1 12.22 35.08 L12.22 35.08 A8.4 8.4 42 0 1 11.6 23.22 L25.79 7.46 A8.4 8.4 42 0 1 37.65 6.84 Z"/>
    <path class="ko" d="M30.17 11.41 Q29.2 10.54 28.33 11.5 L18.03 22.95 Q17.16 23.91 18.12 24.78 L18.28 24.92 Q19.25 25.79 20.11 24.83 L30.42 13.38 Q31.29 12.42 30.32 11.55 Z"/>
    </g>
    <g data-part="slice">
    <path class="gap" d="M25.4 35 A9.6 9.6 0 1 0 44.6 35 A9.6 9.6 0 1 0 25.4 35 Z"/>
    <path d="M25.4 35 A9.6 9.6 0 1 0 44.6 35 A9.6 9.6 0 1 0 25.4 35 Z"/>
    <circle class="ko" cx="33" cy="32.4" r="1.4"/>
    <circle class="ko" cx="37.4" cy="34" r="1.4"/>
    <circle class="ko" cx="34" cy="37.6" r="1.4"/>
    </g>`,
  line: `
    <g data-part="long">
    <path class="s" d="M37.65 6.84 L37.65 6.84 A8.4 8.4 42 0 1 38.27 18.7 L24.09 34.46 A8.4 8.4 42 0 1 12.22 35.08 L12.22 35.08 A8.4 8.4 42 0 1 11.6 23.22 L25.79 7.46 A8.4 8.4 42 0 1 37.65 6.84 Z"/>
    <path d="M30.25 11.48 L18.2 24.85"/>
    </g>
    <g data-part="slice">
    <path class="s ac" d="M25.4 35 A9.6 9.6 0 1 0 44.6 35 A9.6 9.6 0 1 0 25.4 35 Z"/>
    <circle class="dot" cx="33" cy="32.4" r="1.3"/>
    <circle class="dot" cx="37.4" cy="34" r="1.3"/>
    <circle class="dot" cx="34" cy="37.6" r="1.3"/>
    </g>`,
  pen: { 0: [0.2, 6.8] },
  parts: { long: null, slice: null },
  motion: [
    { verb: "slide", part: "slice", by: [2, 2], hold: 50, sfx: "snip" },
    { verb: "slide", part: "long", by: [-1.4, -1], hold: 50, sfx: "none" },
  ],
};
