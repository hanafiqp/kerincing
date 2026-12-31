// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "keycap-enter", label: "Keycap enter", group: "Keyboard keys", story: "Starts a new line", color: "#2FC274", accent: "#A9B6D3",
  body: "plastic", size: 0.2,
  glass: { front: ["cap"], back: ["low"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="low">
    <path class="sh" d="M10.4 8 H37.6 A7.4 7.4 0 0 1 45 15.4 V37.2 A7.4 7.4 0 0 1 37.6 44.6 H10.4 A7.4 7.4 0 0 1 3 37.2 V15.4 A7.4 7.4 0 0 1 10.4 8 Z" fill="#818ca9" transform="translate(0 1.6)"/>
    <path d="M10.4 8 H37.6 A7.4 7.4 0 0 1 45 15.4 V37.2 A7.4 7.4 0 0 1 37.6 44.6 H10.4 A7.4 7.4 0 0 1 3 37.2 V15.4 A7.4 7.4 0 0 1 10.4 8 Z" fill="#A9B6D3"/>
    </g>
    <g data-part="cap">
    <path class="sh" d="M11.8 3.4 H36.2 A6.4 6.4 0 0 1 42.6 9.8 V30.6 A6.4 6.4 0 0 1 36.2 37 H11.8 A6.4 6.4 0 0 1 5.4 30.6 V9.8 A6.4 6.4 0 0 1 11.8 3.4 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M11.8 3.4 H36.2 A6.4 6.4 0 0 1 42.6 9.8 V30.6 A6.4 6.4 0 0 1 36.2 37 H11.8 A6.4 6.4 0 0 1 5.4 30.6 V9.8 A6.4 6.4 0 0 1 11.8 3.4 Z" fill="#2FC274"/>
    <path d="M33.4 12 L33.4 22 L14.6 22 M20.4 16 L14.4 22 L20.4 28" fill="none" stroke="#fff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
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
    <path class="ko" d="M33.25 12 Q31.35 12 31.35 13.9 L31.35 19.15 Q31.35 19.95 30.55 19.95 L16.5 19.95 Q14.6 19.95 14.6 21.85 L14.6 22.15 Q14.6 24.05 16.5 24.05 L34.65 24.05 Q35.45 24.05 35.45 23.25 L35.45 13.9 Q35.45 12 33.55 12 Z"/>
    <path class="ko" d="M20.29 15.89 Q18.95 14.55 17.61 15.89 L12.06 21.43 Q11.5 22 12.06 22.57 L17.61 28.11 Q18.95 29.45 20.29 28.11 L20.51 27.89 Q21.85 26.55 20.51 25.21 L17.87 22.57 Q17.3 22 17.87 21.43 L20.51 18.79 Q21.85 17.45 20.51 16.11 Z"/>
    </g>`,
  line: `
    <g data-part="low">
    <path class="s ac" d="M10.4 8 H37.6 A7.4 7.4 0 0 1 45 15.4 V37.2 A7.4 7.4 0 0 1 37.6 44.6 H10.4 A7.4 7.4 0 0 1 3 37.2 V15.4 A7.4 7.4 0 0 1 10.4 8 Z"/>
    </g>
    <g data-part="cap">
    <path class="s" d="M11.8 3.4 H36.2 A6.4 6.4 0 0 1 42.6 9.8 V30.6 A6.4 6.4 0 0 1 36.2 37 H11.8 A6.4 6.4 0 0 1 5.4 30.6 V9.8 A6.4 6.4 0 0 1 11.8 3.4 Z"/>
    <path d="M33.4 12 L33.4 22 L14.6 22 M20.4 16 L14.4 22 L20.4 28"/>
    </g>`,
  pen: { 0: [74, 7.4], 1: [15.2, 7.4] },
  parts: { low: null, cap: null },
  motion: [
    { verb: "slide", part: "cap", by: [0, 3], hold: 40, sfx: "typing" },
  ],
};
