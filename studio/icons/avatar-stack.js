// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "avatar-stack", label: "Avatar stack", group: "Trips", story: "The whole crew", color: "#8B5CF6", accent: "#FF8A3D",
  body: "ui", size: 0.6,
  glass: { front: ["a"], back: ["c", "b"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="c">
    <path class="sh" d="M27.6 24 A9.4 9.4 0 1 0 46.4 24 A9.4 9.4 0 1 0 27.6 24 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M27.6 24 A9.4 9.4 0 1 0 46.4 24 A9.4 9.4 0 1 0 27.6 24 Z" fill="#16B8C4"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M14.2 24 A10.4 10.4 0 1 0 35 24 A10.4 10.4 0 1 0 14.2 24 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M14.2 24 A10.4 10.4 0 1 0 35 24 A10.4 10.4 0 1 0 14.2 24 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="a">
    <path class="sh" d="M2 24 A10 10 0 1 0 22 24 A10 10 0 1 0 2 24 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M2 24 A10 10 0 1 0 22 24 A10 10 0 1 0 2 24 Z" fill="#8B5CF6"/>
    <path d="M6.92 29.63 L8.16 27.93 L9.93 26.8 L12 26.4 L14.07 26.8 L15.84 27.93 L17.08 29.63" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="12" cy="21" r="3.4" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="c">
    <path class="gap" d="M27.6 24 A9.4 9.4 0 1 0 46.4 24 A9.4 9.4 0 1 0 27.6 24 Z"/>
    <path d="M27.6 24 A9.4 9.4 0 1 0 46.4 24 A9.4 9.4 0 1 0 27.6 24 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M14.2 24 A10.4 10.4 0 1 0 35 24 A10.4 10.4 0 1 0 14.2 24 Z"/>
    <path d="M14.2 24 A10.4 10.4 0 1 0 35 24 A10.4 10.4 0 1 0 14.2 24 Z"/>
    </g>
    <g data-part="a">
    <path class="gap" d="M2 24 A10 10 0 1 0 22 24 A10 10 0 1 0 2 24 Z"/>
    <path d="M2 24 A10 10 0 1 0 22 24 A10 10 0 1 0 2 24 Z"/>
    <path class="ko" d="M7.51 30.06 Q8.24 30.58 8.76 29.85 L8.85 29.73 Q9.29 29.13 9.92 28.73 L9.92 28.73 Q10.54 28.33 11.27 28.19 L11.27 28.19 Q12 28.05 12.73 28.19 L12.73 28.19 Q13.46 28.33 14.08 28.73 L14.08 28.73 Q14.71 29.13 15.15 29.73 L15.24 29.85 Q15.76 30.58 16.49 30.06 L17.41 29.39 Q18.39 28.68 17.68 27.71 L17.44 27.38 Q16.97 26.73 16.3 26.3 L15.35 25.69 Q14.68 25.26 13.89 25.11 L12.79 24.9 Q12 24.75 11.21 24.9 L10.11 25.11 Q9.32 25.26 8.65 25.69 L7.7 26.3 Q7.03 26.73 6.56 27.38 L6.32 27.71 Q5.61 28.68 6.59 29.39 Z"/>
    <circle class="ko" cx="12" cy="21" r="3.4"/>
    </g>`,
  line: `
    <g data-part="c">
    <path class="s ac" d="M27.6 24 A9.4 9.4 0 1 0 46.4 24 A9.4 9.4 0 1 0 27.6 24 Z"/>
    </g>
    <g data-part="b">
    <path class="s ac" d="M14.2 24 A10.4 10.4 0 1 0 35 24 A10.4 10.4 0 1 0 14.2 24 Z"/>
    </g>
    <g data-part="a">
    <path class="s" d="M2 24 A10 10 0 1 0 22 24 A10 10 0 1 0 2 24 Z"/>
    <path d="M6.92 29.63 L8.16 27.93 L9.93 26.8 L12 26.4 L14.07 26.8 L15.84 27.93 L17.08 29.63"/>
    <circle class="dot" cx="12" cy="21" r="2.89"/>
    </g>`,
  pen: { 1: [29.6, 6.2], 2: [29, 6.2] },
  parts: { c: null, b: null, a: null },
  motion: [
    { verb: "slide", part: "a", by: [-2, 0], hold: 50, sfx: "greet" },
    { verb: "slide", part: "b", by: [0, -2.4], hold: 50, sfx: "none", delay: 70 },
    { verb: "slide", part: "c", by: [2, 0], hold: 50, sfx: "none", delay: 140 },
  ],
};
