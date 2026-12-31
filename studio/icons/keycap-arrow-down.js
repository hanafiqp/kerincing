// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "keycap-arrow-down", label: "Keycap arrow down", group: "Keyboard keys", story: "Moves the cursor down", color: "#16B8C4", accent: "#A9B6D3",
  body: "plastic", size: 0.2,
  glass: { front: ["cap"], back: ["low"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="low">
    <path class="sh" d="M10.4 8 H37.6 A7.4 7.4 0 0 1 45 15.4 V37.2 A7.4 7.4 0 0 1 37.6 44.6 H10.4 A7.4 7.4 0 0 1 3 37.2 V15.4 A7.4 7.4 0 0 1 10.4 8 Z" fill="#818ca9" transform="translate(0 1.6)"/>
    <path d="M10.4 8 H37.6 A7.4 7.4 0 0 1 45 15.4 V37.2 A7.4 7.4 0 0 1 37.6 44.6 H10.4 A7.4 7.4 0 0 1 3 37.2 V15.4 A7.4 7.4 0 0 1 10.4 8 Z" fill="#A9B6D3"/>
    </g>
    <g data-part="cap">
    <path class="sh" d="M11.8 3.4 H36.2 A6.4 6.4 0 0 1 42.6 9.8 V30.6 A6.4 6.4 0 0 1 36.2 37 H11.8 A6.4 6.4 0 0 1 5.4 30.6 V9.8 A6.4 6.4 0 0 1 11.8 3.4 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M11.8 3.4 H36.2 A6.4 6.4 0 0 1 42.6 9.8 V30.6 A6.4 6.4 0 0 1 36.2 37 H11.8 A6.4 6.4 0 0 1 5.4 30.6 V9.8 A6.4 6.4 0 0 1 11.8 3.4 Z" fill="#16B8C4"/>
    <path d="M24 12.2 L24 28.4 M31.4 21.4 L24 28.8 L16.6 21.4" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="low">
    <path class="gap" d="M10.4 8 H37.6 A7.4 7.4 0 0 1 45 15.4 V37.2 A7.4 7.4 0 0 1 37.6 44.6 H10.4 A7.4 7.4 0 0 1 3 37.2 V15.4 A7.4 7.4 0 0 1 10.4 8 Z"/>
    <path d="M10.4 8 H37.6 A7.4 7.4 0 0 1 45 15.4 V37.2 A7.4 7.4 0 0 1 37.6 44.6 H10.4 A7.4 7.4 0 0 1 3 37.2 V15.4 A7.4 7.4 0 0 1 10.4 8 Z"/>
    </g>
    <g data-part="cap">
    <path class="gap" d="M11.8 3.4 H36.2 A6.4 6.4 0 0 1 42.6 9.8 V30.6 A6.4 6.4 0 0 1 36.2 37 H11.8 A6.4 6.4 0 0 1 5.4 30.6 V9.8 A6.4 6.4 0 0 1 11.8 3.4 Z"/>
    <path d="M11.8 3.4 H36.2 A6.4 6.4 0 0 1 42.6 9.8 V30.6 A6.4 6.4 0 0 1 36.2 37 H11.8 A6.4 6.4 0 0 1 5.4 30.6 V9.8 A6.4 6.4 0 0 1 11.8 3.4 Z"/>
    <path class="ko" d="M23.84 12.2 Q21.84 12.2 21.84 14.2 L21.84 26.4 Q21.84 28.4 23.84 28.4 L24.16 28.4 Q26.16 28.4 26.16 26.4 L26.16 14.2 Q26.16 12.2 24.16 12.2 Z"/>
    <path class="ko" d="M31.29 21.29 Q29.87 19.87 28.46 21.29 L24.57 25.18 Q24 25.75 23.43 25.18 L19.54 21.29 Q18.13 19.87 16.71 21.29 L16.49 21.51 Q15.07 22.93 16.49 24.34 L23.43 31.29 Q24 31.85 24.57 31.29 L31.51 24.34 Q32.93 22.93 31.51 21.51 Z"/>
    </g>`,
  line: `
    <g data-part="low">
    <path class="s ac" d="M10.4 8 H37.6 A7.4 7.4 0 0 1 45 15.4 V37.2 A7.4 7.4 0 0 1 37.6 44.6 H10.4 A7.4 7.4 0 0 1 3 37.2 V15.4 A7.4 7.4 0 0 1 10.4 8 Z"/>
    </g>
    <g data-part="cap">
    <path class="s" d="M11.8 3.4 H36.2 A6.4 6.4 0 0 1 42.6 9.8 V30.6 A6.4 6.4 0 0 1 36.2 37 H11.8 A6.4 6.4 0 0 1 5.4 30.6 V9.8 A6.4 6.4 0 0 1 11.8 3.4 Z"/>
    <path d="M24 12.2 L24 28.4 M31.4 21.4 L24 28.8 L16.6 21.4"/>
    </g>`,
  pen: { 0: [74, 7.4], 1: [15.2, 7.4] },
  parts: { low: null, cap: null },
  motion: [
    { verb: "slide", part: "cap", by: [0, 3], hold: 40, sfx: "typing" },
  ],
};
