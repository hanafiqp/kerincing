// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "night-audit", label: "Night audit", group: "Hotel desk", story: "The day closes at two", color: "#6674C8", accent: "#FFBE2E",
  body: "ui", size: 0.6,
  glass: { front: ["book"], back: [], top: ["moon"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="book">
    <path class="sh" d="M7.6 15 H30.4 A4.6 4.6 0 0 1 35 19.6 V40.4 A4.6 4.6 0 0 1 30.4 45 H7.6 A4.6 4.6 0 0 1 3 40.4 V19.6 A4.6 4.6 0 0 1 7.6 15 Z" fill="#505ba0" transform="translate(0 1.6)"/>
    <path d="M7.6 15 H30.4 A4.6 4.6 0 0 1 35 19.6 V40.4 A4.6 4.6 0 0 1 30.4 45 H7.6 A4.6 4.6 0 0 1 3 40.4 V19.6 A4.6 4.6 0 0 1 7.6 15 Z" fill="#6674C8"/>
    <path d="M10 24 L27 24 M10 31 L22 31 M10 38 L17 38" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="moon">
    <path class="sh" d="M34.28 2.5999999999999996 A11.4 11.4 0 1 0 43.4 17.876 A9.347999999999999 9.347999999999999 0 0 1 34.28 2.5999999999999996 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M34.28 2.5999999999999996 A11.4 11.4 0 1 0 43.4 17.876 A9.347999999999999 9.347999999999999 0 0 1 34.28 2.5999999999999996 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="book">
    <path class="gap" d="M7.6 15 H30.4 A4.6 4.6 0 0 1 35 19.6 V40.4 A4.6 4.6 0 0 1 30.4 45 H7.6 A4.6 4.6 0 0 1 3 40.4 V19.6 A4.6 4.6 0 0 1 7.6 15 Z"/>
    <path d="M7.6 15 H30.4 A4.6 4.6 0 0 1 35 19.6 V40.4 A4.6 4.6 0 0 1 30.4 45 H7.6 A4.6 4.6 0 0 1 3 40.4 V19.6 A4.6 4.6 0 0 1 7.6 15 Z"/>
    <path class="ko" d="M10 24.14 Q10 25.84 11.7 25.84 L25.3 25.84 Q27 25.84 27 24.14 L27 23.86 Q27 22.16 25.3 22.16 L11.7 22.16 Q10 22.16 10 23.86 Z"/>
    <path class="ko" d="M10 31.14 Q10 32.84 11.7 32.84 L20.3 32.84 Q22 32.84 22 31.14 L22 30.86 Q22 29.16 20.3 29.16 L11.7 29.16 Q10 29.16 10 30.86 Z"/>
    <path class="ko" d="M10 38.14 Q10 39.84 11.7 39.84 L15.3 39.84 Q17 39.84 17 38.14 L17 37.86 Q17 36.16 15.3 36.16 L11.7 36.16 Q10 36.16 10 37.86 Z"/>
    </g>
    <g data-part="moon">
    <path class="gap" d="M34.28 2.5999999999999996 A11.4 11.4 0 1 0 43.4 17.876 A9.347999999999999 9.347999999999999 0 0 1 34.28 2.5999999999999996 Z"/>
    <path d="M34.28 2.5999999999999996 A11.4 11.4 0 1 0 43.4 17.876 A9.347999999999999 9.347999999999999 0 0 1 34.28 2.5999999999999996 Z"/>
    </g>`,
  line: `
    <g data-part="book">
    <path class="s" d="M7.6 15 H30.4 A4.6 4.6 0 0 1 35 19.6 V40.4 A4.6 4.6 0 0 1 30.4 45 H7.6 A4.6 4.6 0 0 1 3 40.4 V19.6 A4.6 4.6 0 0 1 7.6 15 Z"/>
    <path d="M10 24 L27 24 M10 31 L22 31 M10 38 L17 38"/>
    </g>
    <g data-part="moon">
    <path class="s ac" d="M34.28 2.5999999999999996 A11.4 11.4 0 1 0 43.4 17.876 A9.347999999999999 9.347999999999999 0 0 1 34.28 2.5999999999999996 Z"/>
    </g>`,
  pen: { 0: [42.8, 7.4], 2: [2, 6.2] },
  parts: { book: null, moon: null },
  motion: [
    { verb: "ring", part: "moon", pivot: [34, 14], amp: 8, cycles: 2, tone: "none", sfx: "write" },
  ],
};
