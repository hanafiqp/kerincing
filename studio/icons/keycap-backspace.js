// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "keycap-backspace", label: "Keycap backspace", group: "Keyboard keys", story: "Takes the last letter", color: "#FF6FA5", accent: "#A9B6D3",
  body: "plastic", size: 0.2,
  glass: { front: ["cap"], back: ["low"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="low">
    <path class="sh" d="M10.4 8 H37.6 A7.4 7.4 0 0 1 45 15.4 V37.2 A7.4 7.4 0 0 1 37.6 44.6 H10.4 A7.4 7.4 0 0 1 3 37.2 V15.4 A7.4 7.4 0 0 1 10.4 8 Z" fill="#818ca9" transform="translate(0 1.6)"/>
    <path d="M10.4 8 H37.6 A7.4 7.4 0 0 1 45 15.4 V37.2 A7.4 7.4 0 0 1 37.6 44.6 H10.4 A7.4 7.4 0 0 1 3 37.2 V15.4 A7.4 7.4 0 0 1 10.4 8 Z" fill="#A9B6D3"/>
    </g>
    <g data-part="cap">
    <path class="sh" d="M11.8 3.4 H36.2 A6.4 6.4 0 0 1 42.6 9.8 V30.6 A6.4 6.4 0 0 1 36.2 37 H11.8 A6.4 6.4 0 0 1 5.4 30.6 V9.8 A6.4 6.4 0 0 1 11.8 3.4 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M11.8 3.4 H36.2 A6.4 6.4 0 0 1 42.6 9.8 V30.6 A6.4 6.4 0 0 1 36.2 37 H11.8 A6.4 6.4 0 0 1 5.4 30.6 V9.8 A6.4 6.4 0 0 1 11.8 3.4 Z" fill="#FF6FA5"/>
    <path d="M35 12 L20 12 L12 20.4 L20 28.8 L35 28.8 L35 12 M23 17 L29.6 23.8 M29.6 17 L23 23.8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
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
    <path class="ko" d="M36.21 19.31 Q36.21 10.92 27.83 10.7 L26.16 10.66 Q19.44 10.48 14.91 15.44 L14.91 15.44 Q10.38 20.4 14.91 25.36 L14.91 25.36 Q19.44 30.32 26.16 30.14 L27.83 30.1 Q36.21 29.88 36.21 21.49 Z M33.79 21.1 Q33.79 27.72 27.17 27.5 L25.44 27.44 Q20.56 27.28 17.09 23.84 L17.09 23.84 Q13.62 20.4 17.09 16.96 L17.09 16.96 Q20.56 13.52 25.44 13.36 L27.17 13.3 Q33.79 13.08 33.79 19.7 Z"/>
    <path class="ko" d="M22.91 17.08 Q21.84 18.13 22.88 19.2 L27.39 23.85 Q28.44 24.93 29.51 23.88 L29.69 23.72 Q30.76 22.67 29.72 21.6 L25.21 16.95 Q24.16 15.87 23.09 16.92 Z"/>
    <path class="ko" d="M29.51 16.92 Q28.44 15.87 27.39 16.95 L22.88 21.6 Q21.84 22.67 22.91 23.72 L23.09 23.88 Q24.16 24.93 25.21 23.85 L29.72 19.2 Q30.76 18.13 29.69 17.08 Z"/>
    </g>`,
  line: `
    <g data-part="low">
    <path class="s ac" d="M10.4 8 H37.6 A7.4 7.4 0 0 1 45 15.4 V37.2 A7.4 7.4 0 0 1 37.6 44.6 H10.4 A7.4 7.4 0 0 1 3 37.2 V15.4 A7.4 7.4 0 0 1 10.4 8 Z"/>
    </g>
    <g data-part="cap">
    <path class="s" d="M11.8 3.4 H36.2 A6.4 6.4 0 0 1 42.6 9.8 V30.6 A6.4 6.4 0 0 1 36.2 37 H11.8 A6.4 6.4 0 0 1 5.4 30.6 V9.8 A6.4 6.4 0 0 1 11.8 3.4 Z"/>
    <path d="M35 12 L20 12 L12 20.4 L20 28.8 L35 28.8 L35 12 M23 17 L29.6 23.8 M29.6 17 L23 23.8"/>
    </g>`,
  pen: { 0: [74, 7.4], 1: [15.2, 7.4] },
  parts: { low: null, cap: null },
  motion: [
    { verb: "slide", part: "cap", by: [0, 3], hold: 40, sfx: "typing" },
  ],
};
