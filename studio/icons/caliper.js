// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "caliper", label: "Caliper", group: "Tools", story: "Measures to a hair", color: "#4A90FF", accent: "#A3B1CC",
  body: "metal", size: 0.6,
  glass: { front: ["slide"], back: ["rule"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="rule">
    <path class="sh" d="M4 6 H44 V14 H15 V32 L9 28 V14 H4 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M4 6 H44 V14 H15 V32 L9 28 V14 H4 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="slide">
    <path class="sh" d="M20 4 H33 A2 2 0 0 1 35 6 V17 H27 V28 L21 32 V17 H18 V6 A2 2 0 0 1 20 4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M20 4 H33 A2 2 0 0 1 35 6 V17 H27 V28 L21 32 V17 H18 V6 A2 2 0 0 1 20 4 Z" fill="#4A90FF"/>
    <path d="M24 8 L24 12 M29.4 8 L29.4 12" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="rule">
    <path class="gap" d="M4 6 H44 V14 H15 V32 L9 28 V14 H4 Z"/>
    <path d="M4 6 H44 V14 H15 V32 L9 28 V14 H4 Z"/>
    </g>
    <g data-part="slide">
    <path class="gap" d="M20 4 H33 A2 2 0 0 1 35 6 V17 H27 V28 L21 32 V17 H18 V6 A2 2 0 0 1 20 4 Z"/>
    <path d="M20 4 H33 A2 2 0 0 1 35 6 V17 H27 V28 L21 32 V17 H18 V6 A2 2 0 0 1 20 4 Z"/>
    <path class="ko" d="M23.9 8 Q22.6 8 22.6 9.3 L22.6 10.7 Q22.6 12 23.9 12 L24.1 12 Q25.4 12 25.4 10.7 L25.4 9.3 Q25.4 8 24.1 8 Z"/>
    <path class="ko" d="M29.3 8 Q28 8 28 9.3 L28 10.7 Q28 12 29.3 12 L29.5 12 Q30.8 12 30.8 10.7 L30.8 9.3 Q30.8 8 29.5 8 Z"/>
    </g>`,
  line: `
    <g data-part="rule">
    <path class="s ac" d="M4 6 H44 V14 H15 V32 L9 28 V14 H4 Z"/>
    </g>
    <g data-part="slide">
    <path class="s" d="M20 4 H33 A2 2 0 0 1 35 6 V17 H27 V28 L21 32 V17 H18 V6 A2 2 0 0 1 20 4 Z"/>
    <path d="M24 8 L24 12 M29.4 8 L29.4 12"/>
    </g>`,
  pen: { 0: [2, 7.4], 1: [36.8, 6.3] },
  parts: { rule: null, slide: null },
  motion: [
    { verb: "slide", part: "slide", by: [5, 0], hold: 140, sfx: "click" },
  ],
};
