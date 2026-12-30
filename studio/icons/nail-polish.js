// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "nail-polish", label: "Nail polish", group: "Home & furniture", story: "Brushes on a coat", color: "#FF5C93", accent: "#8B5CF6",
  body: "glass", size: 0.1,
  glass: { front: ["bottle"], back: ["cap"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cap">
    <path class="sh" d="M20 3.4 H28 L31 24 H17 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M20 3.4 H28 L31 24 H17 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="bottle">
    <path class="sh" d="M15 25.4 H33 C39 27 41 31 41 36 V40 A4.4 4.4 0 0 1 36.6 44.4 H11.4 A4.4 4.4 0 0 1 7 40 V36 C7 31 9 27 15 25.4 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M15 25.4 H33 C39 27 41 31 41 36 V40 A4.4 4.4 0 0 1 36.6 44.4 H11.4 A4.4 4.4 0 0 1 7 40 V36 C7 31 9 27 15 25.4 Z" fill="#FF5C93"/>
    <path d="M13 37 L13.17 35.09 L13.66 33.24 L14.47 31.5 L15.57 29.93 L16.93 28.57" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cap">
    <path class="gap" d="M20 3.4 H28 L31 24 H17 Z"/>
    <path d="M20 3.4 H28 L31 24 H17 Z"/>
    </g>
    <g data-part="bottle">
    <path class="gap" d="M15 25.4 H33 C39 27 41 31 41 36 V40 A4.4 4.4 0 0 1 36.6 44.4 H11.4 A4.4 4.4 0 0 1 7 40 V36 C7 31 9 27 15 25.4 Z"/>
    <path d="M15 25.4 H33 C39 27 41 31 41 36 V40 A4.4 4.4 0 0 1 36.6 44.4 H11.4 A4.4 4.4 0 0 1 7 40 V36 C7 31 9 27 15 25.4 Z"/>
    <path class="ko" d="M13.5 37.04 Q14.4 37.12 14.48 36.23 L14.49 36.13 Q14.56 35.33 14.76 34.56 L14.78 34.49 Q14.99 33.72 15.33 32.99 L15.36 32.93 Q15.69 32.2 16.15 31.55 L16.19 31.49 Q16.65 30.84 17.22 30.27 L17.29 30.2 Q17.92 29.57 17.29 28.93 L16.66 28.3 Q15.94 27.58 15.22 28.3 L15.06 28.46 Q14.49 29.02 14.04 29.68 L13.71 30.14 Q13.25 30.8 12.92 31.52 L12.68 32.03 Q12.34 32.76 12.13 33.53 L11.99 34.07 Q11.78 34.85 11.71 35.64 L11.69 35.86 Q11.6 36.88 12.62 36.97 Z"/>
    </g>`,
  line: `
    <g data-part="cap">
    <path class="s ac" d="M20 3.4 H28 L31 24 H17 Z"/>
    </g>
    <g data-part="bottle">
    <path class="s" d="M15 25.4 H33 C39 27 41 31 41 36 V40 A4.4 4.4 0 0 1 36.6 44.4 H11.4 A4.4 4.4 0 0 1 7 40 V36 C7 31 9 27 15 25.4 Z"/>
    <path d="M13 37 L13.17 35.09 L13.66 33.24 L14.47 31.5 L15.57 29.93 L16.93 28.57"/>
    </g>`,
  pen: { 0: [10.4, 5.6], 1: [23, 6.7] },
  parts: { cap: null, bottle: null },
  motion: [
    { verb: "slide", part: "cap", by: [0, -4], hold: 50, sfx: "pop" },
  ],
};
