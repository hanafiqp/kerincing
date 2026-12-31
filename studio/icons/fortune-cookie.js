// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "fortune-cookie", label: "Fortune cookie", group: "More food", story: "Good news inside", color: "#FFBE2E", accent: "#FF5C93",
  body: "food", size: 0.1,
  glass: { front: ["cookie"], back: ["note"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="note">
    <path class="sh" d="M22.42 25.3 L44.13 29.92 A1.4 1.4 12 0 1 45.21 31.58 L44.13 36.66 A1.4 1.4 12 0 1 42.47 37.74 L20.76 33.12 A1.4 1.4 12 0 1 19.68 31.46 L20.76 26.38 A1.4 1.4 12 0 1 22.42 25.3 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M22.42 25.3 L44.13 29.92 A1.4 1.4 12 0 1 45.21 31.58 L44.13 36.66 A1.4 1.4 12 0 1 42.47 37.74 L20.76 33.12 A1.4 1.4 12 0 1 19.68 31.46 L20.76 26.38 A1.4 1.4 12 0 1 22.42 25.3 Z" fill="#FF5C93"/>
    </g>
    <g data-part="cookie">
    <path class="sh" d="M4 30 C3 16 13 7 25 7 C36 7 44 15 44 26 C38 21 31 20 26 27 C23 36 9 40 4 30 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M4 30 C3 16 13 7 25 7 C36 7 44 15 44 26 C38 21 31 20 26 27 C23 36 9 40 4 30 Z" fill="#FFBE2E"/>
    <path d="M26 26 L21 17" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="note">
    <path class="gap" d="M22.42 25.3 L44.13 29.92 A1.4 1.4 12 0 1 45.21 31.58 L44.13 36.66 A1.4 1.4 12 0 1 42.47 37.74 L20.76 33.12 A1.4 1.4 12 0 1 19.68 31.46 L20.76 26.38 A1.4 1.4 12 0 1 22.42 25.3 Z"/>
    <path d="M22.42 25.3 L44.13 29.92 A1.4 1.4 12 0 1 45.21 31.58 L44.13 36.66 A1.4 1.4 12 0 1 42.47 37.74 L20.76 33.12 A1.4 1.4 12 0 1 19.68 31.46 L20.76 26.38 A1.4 1.4 12 0 1 22.42 25.3 Z"/>
    </g>
    <g data-part="cookie">
    <path class="gap" d="M4 30 C3 16 13 7 25 7 C36 7 44 15 44 26 C38 21 31 20 26 27 C23 36 9 40 4 30 Z"/>
    <path d="M4 30 C3 16 13 7 25 7 C36 7 44 15 44 26 C38 21 31 20 26 27 C23 36 9 40 4 30 Z"/>
    <path class="ko" d="M26.1 25.94 Q27.42 25.21 26.69 23.9 L23.14 17.52 Q22.42 16.21 21.1 16.94 L20.9 17.06 Q19.58 17.79 20.31 19.1 L23.86 25.48 Q24.58 26.79 25.9 26.06 Z"/>
    </g>`,
  line: `
    <g data-part="note">
    <path class="s ac" d="M22.42 25.3 L44.13 29.92 A1.4 1.4 12 0 1 45.21 31.58 L44.13 36.66 A1.4 1.4 12 0 1 42.47 37.74 L20.76 33.12 A1.4 1.4 12 0 1 19.68 31.46 L20.76 26.38 A1.4 1.4 12 0 1 22.42 25.3 Z"/>
    </g>
    <g data-part="cookie">
    <path class="s" d="M4 30 C3 16 13 7 25 7 C36 7 44 15 44 26 C38 21 31 20 26 27 C23 36 9 40 4 30 Z"/>
    <path d="M26 26 L21 17"/>
    </g>`,
  pen: { 1: [48.2, 7.4] },
  parts: { note: null, cookie: null },
  motion: [
    { verb: "press", part: "cookie", depth: 2.4, sfx: "crack" },
    { verb: "slide", part: "note", by: [3, 1], hold: 50, sfx: "none", delay: 120 },
  ],
};
