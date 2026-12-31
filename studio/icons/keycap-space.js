// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "keycap-space", label: "Keycap space", group: "Keyboard keys", story: "Room between words", color: "#7C8DB5", accent: "#A9B6D3",
  body: "plastic", size: 0.2,
  glass: { front: ["cap"], back: ["low"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="low">
    <path class="sh" d="M10.4 8 H37.6 A7.4 7.4 0 0 1 45 15.4 V37.2 A7.4 7.4 0 0 1 37.6 44.6 H10.4 A7.4 7.4 0 0 1 3 37.2 V15.4 A7.4 7.4 0 0 1 10.4 8 Z" fill="#818ca9" transform="translate(0 1.6)"/>
    <path d="M10.4 8 H37.6 A7.4 7.4 0 0 1 45 15.4 V37.2 A7.4 7.4 0 0 1 37.6 44.6 H10.4 A7.4 7.4 0 0 1 3 37.2 V15.4 A7.4 7.4 0 0 1 10.4 8 Z" fill="#A9B6D3"/>
    </g>
    <g data-part="cap">
    <path class="sh" d="M11.8 3.4 H36.2 A6.4 6.4 0 0 1 42.6 9.8 V30.6 A6.4 6.4 0 0 1 36.2 37 H11.8 A6.4 6.4 0 0 1 5.4 30.6 V9.8 A6.4 6.4 0 0 1 11.8 3.4 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M11.8 3.4 H36.2 A6.4 6.4 0 0 1 42.6 9.8 V30.6 A6.4 6.4 0 0 1 36.2 37 H11.8 A6.4 6.4 0 0 1 5.4 30.6 V9.8 A6.4 6.4 0 0 1 11.8 3.4 Z" fill="#7C8DB5"/>
    <path d="M13 19 L13 25.6 L35 25.6 L35 19" fill="none" stroke="#fff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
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
    <path class="ko" d="M12.85 19 Q10.95 19 10.95 20.9 L10.95 26.85 Q10.95 27.65 11.75 27.65 L36.25 27.65 Q37.05 27.65 37.05 26.85 L37.05 20.9 Q37.05 19 35.15 19 L34.85 19 Q32.95 19 32.95 20.9 L32.95 22.75 Q32.95 23.55 32.15 23.55 L15.85 23.55 Q15.05 23.55 15.05 22.75 L15.05 20.9 Q15.05 19 13.15 19 Z"/>
    </g>`,
  line: `
    <g data-part="low">
    <path class="s ac" d="M10.4 8 H37.6 A7.4 7.4 0 0 1 45 15.4 V37.2 A7.4 7.4 0 0 1 37.6 44.6 H10.4 A7.4 7.4 0 0 1 3 37.2 V15.4 A7.4 7.4 0 0 1 10.4 8 Z"/>
    </g>
    <g data-part="cap">
    <path class="s" d="M11.8 3.4 H36.2 A6.4 6.4 0 0 1 42.6 9.8 V30.6 A6.4 6.4 0 0 1 36.2 37 H11.8 A6.4 6.4 0 0 1 5.4 30.6 V9.8 A6.4 6.4 0 0 1 11.8 3.4 Z"/>
    <path d="M13 19 L13 25.6 L35 25.6 L35 19"/>
    </g>`,
  pen: { 0: [74, 7.4], 1: [15.2, 7.4] },
  parts: { low: null, cap: null },
  motion: [
    { verb: "slide", part: "cap", by: [0, 3], hold: 40, sfx: "typing" },
  ],
};
