// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "suggestion-box", label: "Suggestion box", group: "Desk & paper", story: "Drop a thought in", color: "#8B5CF6", accent: "#FFBE2E",
  body: "wood", size: 0.8,
  glass: { front: ["box"], back: ["note"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="note">
    <path class="sh" d="M20.1 2.36 L30.4 3.81 A1.8 1.8 8 0 1 31.93 5.84 L30.07 19.11 A1.8 1.8 8 0 1 28.04 20.65 L17.74 19.2 A1.8 1.8 8 0 1 16.21 17.17 L18.07 3.9 A1.8 1.8 8 0 1 20.1 2.36 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M20.1 2.36 L30.4 3.81 A1.8 1.8 8 0 1 31.93 5.84 L30.07 19.11 A1.8 1.8 8 0 1 28.04 20.65 L17.74 19.2 A1.8 1.8 8 0 1 16.21 17.17 L18.07 3.9 A1.8 1.8 8 0 1 20.1 2.36 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="box">
    <path class="sh" d="M10 17 H38 A4 4 0 0 1 42 21 V40 A4 4 0 0 1 38 44 H10 A4 4 0 0 1 6 40 V21 A4 4 0 0 1 10 17 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M10 17 H38 A4 4 0 0 1 42 21 V40 A4 4 0 0 1 38 44 H10 A4 4 0 0 1 6 40 V21 A4 4 0 0 1 10 17 Z" fill="#8B5CF6"/>
    <path d="M15 24 L33 24" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24 40.6 C20.6 38.2 17 35.4 17 32.2 C17 28 22.2 27.2 24 31 C25.8 27.2 31 28 31 32.2 C31 35.4 27.4 38.2 24 40.6 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="note">
    <path class="gap" d="M20.1 2.36 L30.4 3.81 A1.8 1.8 8 0 1 31.93 5.84 L30.07 19.11 A1.8 1.8 8 0 1 28.04 20.65 L17.74 19.2 A1.8 1.8 8 0 1 16.21 17.17 L18.07 3.9 A1.8 1.8 8 0 1 20.1 2.36 Z"/>
    <path d="M20.1 2.36 L30.4 3.81 A1.8 1.8 8 0 1 31.93 5.84 L30.07 19.11 A1.8 1.8 8 0 1 28.04 20.65 L17.74 19.2 A1.8 1.8 8 0 1 16.21 17.17 L18.07 3.9 A1.8 1.8 8 0 1 20.1 2.36 Z"/>
    </g>
    <g data-part="box">
    <path class="gap" d="M10 17 H38 A4 4 0 0 1 42 21 V40 A4 4 0 0 1 38 44 H10 A4 4 0 0 1 6 40 V21 A4 4 0 0 1 10 17 Z"/>
    <path d="M10 17 H38 A4 4 0 0 1 42 21 V40 A4 4 0 0 1 38 44 H10 A4 4 0 0 1 6 40 V21 A4 4 0 0 1 10 17 Z"/>
    <path class="ko" d="M15 24.14 Q15 25.94 16.8 25.94 L31.2 25.94 Q33 25.94 33 24.14 L33 23.86 Q33 22.06 31.2 22.06 L16.8 22.06 Q15 22.06 15 23.86 Z"/>
    <path class="ko" d="M24 40.6 C20.6 38.2 17 35.4 17 32.2 C17 28 22.2 27.2 24 31 C25.8 27.2 31 28 31 32.2 C31 35.4 27.4 38.2 24 40.6 Z"/>
    </g>`,
  line: `
    <g data-part="note">
    <path class="s ac" d="M20.1 2.36 L30.4 3.81 A1.8 1.8 8 0 1 31.93 5.84 L30.07 19.11 A1.8 1.8 8 0 1 28.04 20.65 L17.74 19.2 A1.8 1.8 8 0 1 16.21 17.17 L18.07 3.9 A1.8 1.8 8 0 1 20.1 2.36 Z"/>
    </g>
    <g data-part="box">
    <path class="s" d="M10 17 H38 A4 4 0 0 1 42 21 V40 A4 4 0 0 1 38 44 H10 A4 4 0 0 1 6 40 V21 A4 4 0 0 1 10 17 Z"/>
    <path d="M15 24 L33 24"/>
    <path class="s lt" d="M24 40.6 C20.6 38.2 17 35.4 17 32.2 C17 28 22.2 27.2 24 31 C25.8 27.2 31 28 31 32.2 C31 35.4 27.4 38.2 24 40.6 Z"/>
    </g>`,
  pen: { 1: [35.6, 7.4] },
  parts: { note: null, box: null },
  motion: [
    { verb: "slide", part: "note", by: [0, 5], hold: 90, sfx: "tuck" },
  ],
};
