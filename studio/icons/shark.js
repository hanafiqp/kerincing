// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "shark", label: "Shark", group: "Sea animals", story: "Fin cuts the water", color: "#6C88B8",
  body: "creature", size: 4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="shark">
    <path class="sh" d="M3.6 27 C9 18 17 14.6 22 14.4 L28 4.6 A1.6 1.6 0 0 1 30.8 5.4 L31.6 15.6 C35 17 38 19.6 40 22 L44.6 16.4 V38 L38.6 31.4 C33 36 29 37 25.6 37 L20 44 L18 37 C12 36.4 7 33 3.6 27 Z" fill="#546a95" transform="translate(0 1.6)"/>
    <path d="M3.6 27 C9 18 17 14.6 22 14.4 L28 4.6 A1.6 1.6 0 0 1 30.8 5.4 L31.6 15.6 C35 17 38 19.6 40 22 L44.6 16.4 V38 L38.6 31.4 C33 36 29 37 25.6 37 L20 44 L18 37 C12 36.4 7 33 3.6 27 Z" fill="#6C88B8"/>
    <path d="M5 28.6 C13 31.4 24 32 36 29.6 C32 34.6 26 36.8 20 36.8 C13 36.8 8 33.4 5 28.6 Z" fill="#dfe5ef"/>
    <path d="M22 20.4 L22 26" fill="none" stroke="#546a95" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="13.4" cy="23" r="2" fill="#546a95"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="shark">
    <path class="gap" d="M3.6 27 C9 18 17 14.6 22 14.4 L28 4.6 A1.6 1.6 0 0 1 30.8 5.4 L31.6 15.6 C35 17 38 19.6 40 22 L44.6 16.4 V38 L38.6 31.4 C33 36 29 37 25.6 37 L20 44 L18 37 C12 36.4 7 33 3.6 27 Z"/>
    <path d="M3.6 27 C9 18 17 14.6 22 14.4 L28 4.6 A1.6 1.6 0 0 1 30.8 5.4 L31.6 15.6 C35 17 38 19.6 40 22 L44.6 16.4 V38 L38.6 31.4 C33 36 29 37 25.6 37 L20 44 L18 37 C12 36.4 7 33 3.6 27 Z"/>
    <path class="ko" d="M5 28.6 C13 31.4 24 32 36 29.6 C32 34.6 26 36.8 20 36.8 C13 36.8 8 33.4 5 28.6 Z"/>
    <path class="ko" d="M21.9 20.4 Q20.6 20.4 20.6 21.7 L20.6 24.7 Q20.6 26 21.9 26 L22.1 26 Q23.4 26 23.4 24.7 L23.4 21.7 Q23.4 20.4 22.1 20.4 Z"/>
    <circle class="ko" cx="13.4" cy="23" r="2"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="shark">
    <path class="s" d="M3.6 27 C9 18 17 14.6 22 14.4 L28 4.6 A1.6 1.6 0 0 1 30.8 5.4 L31.6 15.6 C35 17 38 19.6 40 22 L44.6 16.4 V38 L38.6 31.4 C33 36 29 37 25.6 37 L20 44 L18 37 C12 36.4 7 33 3.6 27 Z"/>
    <path class="s lt" d="M5 28.6 C13 31.4 24 32 36 29.6 C32 34.6 26 36.8 20 36.8 C13 36.8 8 33.4 5 28.6 Z"/>
    <path d="M22 20.4 L22 26"/>
    <circle class="dot" cx="13.4" cy="23" r="1.7"/>
    </g>
    </g>`,
  pen: { 0: [73.4, 7.4], 1: "M34.96 32.57 L26.69 33.31 Q19.72 33.94 12.78 32.97 L5.84 32" },
  parts: { all: null, shark: "all" },
  motion: [
    { verb: "slide", part: "all", by: [-4, 0], hold: 120, sfx: "water" },
  ],
};
