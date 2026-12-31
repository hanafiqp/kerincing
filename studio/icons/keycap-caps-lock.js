// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "keycap-caps-lock", label: "Keycap caps lock", group: "Keyboard keys", story: "Stays on big letters", color: "#FFA51F", accent: "#A9B6D3",
  body: "plastic", size: 0.2,
  glass: { front: ["cap"], back: ["low"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="low">
    <path class="sh" d="M10.4 8 H37.6 A7.4 7.4 0 0 1 45 15.4 V37.2 A7.4 7.4 0 0 1 37.6 44.6 H10.4 A7.4 7.4 0 0 1 3 37.2 V15.4 A7.4 7.4 0 0 1 10.4 8 Z" fill="#818ca9" transform="translate(0 1.6)"/>
    <path d="M10.4 8 H37.6 A7.4 7.4 0 0 1 45 15.4 V37.2 A7.4 7.4 0 0 1 37.6 44.6 H10.4 A7.4 7.4 0 0 1 3 37.2 V15.4 A7.4 7.4 0 0 1 10.4 8 Z" fill="#A9B6D3"/>
    </g>
    <g data-part="cap">
    <path class="sh" d="M11.8 3.4 H36.2 A6.4 6.4 0 0 1 42.6 9.8 V30.6 A6.4 6.4 0 0 1 36.2 37 H11.8 A6.4 6.4 0 0 1 5.4 30.6 V9.8 A6.4 6.4 0 0 1 11.8 3.4 Z" fill="#c17f23" transform="translate(0 1.6)"/>
    <path d="M11.8 3.4 H36.2 A6.4 6.4 0 0 1 42.6 9.8 V30.6 A6.4 6.4 0 0 1 36.2 37 H11.8 A6.4 6.4 0 0 1 5.4 30.6 V9.8 A6.4 6.4 0 0 1 11.8 3.4 Z" fill="#FFA51F"/>
    <path d="M24 8.6 L14 18 L19.4 18 L19.4 23 L28.6 23 L28.6 18 L34 18 L24 8.6 M19.4 29.4 L28.6 29.4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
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
    <path class="ko" d="M29.73 12.13 Q24 6.98 18.27 12.13 L14.8 15.26 Q12.54 17.29 15.42 18.24 L15.81 18.37 Q18.3 19.19 18.46 21.81 L18.46 21.81 Q18.63 24.42 21.25 24.42 L26.75 24.42 Q29.37 24.42 29.54 21.81 L29.54 21.81 Q29.7 19.19 32.19 18.37 L32.58 18.24 Q35.46 17.29 33.2 15.26 Z M30.63 16.81 Q32.54 18.71 30.02 17.76 L29.73 17.65 Q27.5 16.81 27.66 19.19 L27.66 19.19 Q27.83 21.58 25.44 21.58 L22.56 21.58 Q20.17 21.58 20.34 19.19 L20.34 19.19 Q20.5 16.81 18.27 17.65 L17.98 17.76 Q15.46 18.71 17.37 16.81 L19.73 14.47 Q24 10.22 28.27 14.47 Z"/>
    <path class="ko" d="M19.4 29.52 Q19.4 31.02 20.9 31.02 L27.1 31.02 Q28.6 31.02 28.6 29.52 L28.6 29.28 Q28.6 27.78 27.1 27.78 L20.9 27.78 Q19.4 27.78 19.4 29.28 Z"/>
    </g>`,
  line: `
    <g data-part="low">
    <path class="s ac" d="M10.4 8 H37.6 A7.4 7.4 0 0 1 45 15.4 V37.2 A7.4 7.4 0 0 1 37.6 44.6 H10.4 A7.4 7.4 0 0 1 3 37.2 V15.4 A7.4 7.4 0 0 1 10.4 8 Z"/>
    </g>
    <g data-part="cap">
    <path class="s" d="M11.8 3.4 H36.2 A6.4 6.4 0 0 1 42.6 9.8 V30.6 A6.4 6.4 0 0 1 36.2 37 H11.8 A6.4 6.4 0 0 1 5.4 30.6 V9.8 A6.4 6.4 0 0 1 11.8 3.4 Z"/>
    <path d="M24 8.6 L14 18 L19.4 18 L19.4 23 L28.6 23 L28.6 18 L34 18 L24 8.6 M19.4 29.4 L28.6 29.4"/>
    </g>`,
  pen: { 0: [74, 7.4], 1: [17, 7.4] },
  parts: { low: null, cap: null },
  motion: [
    { verb: "slide", part: "cap", by: [0, 3], hold: 40, sfx: "typing" },
  ],
};
