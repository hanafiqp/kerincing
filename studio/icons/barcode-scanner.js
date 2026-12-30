// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "barcode-scanner", label: "Barcode scanner", group: "Gadgets", story: "Beep", color: "#FF5263", accent: "#FFBE2E",
  body: "plastic", size: 0.4,
  glass: { front: ["gun"], back: ["beam"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="beam">
    <path class="sh" d="M33.57 10.71 A1.8 1.8 0 0 1 32.43 7.29 L44.43 3.29 A1.8 1.8 0 0 1 45.57 6.71 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M33.57 10.71 A1.8 1.8 0 0 1 32.43 7.29 L44.43 3.29 A1.8 1.8 0 0 1 45.57 6.71 Z" fill="#FFBE2E"/>
    <path class="sh" d="M34 16.8 A1.8 1.8 0 0 1 34 13.2 L45 13.2 A1.8 1.8 0 0 1 45 16.8 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M34 16.8 A1.8 1.8 0 0 1 34 13.2 L45 13.2 A1.8 1.8 0 0 1 45 16.8 Z" fill="#FFBE2E"/>
    <path class="sh" d="M32.43 22.71 A1.8 1.8 0 0 1 33.57 19.29 L45.57 23.29 A1.8 1.8 0 0 1 44.43 26.71 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M32.43 22.71 A1.8 1.8 0 0 1 33.57 19.29 L45.57 23.29 A1.8 1.8 0 0 1 44.43 26.71 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="gun">
    <path class="sh" d="M6 6 H24 A6 6 0 0 1 30 12 V18 A6 6 0 0 1 24 24 H19 L22 41 A3 3 0 0 1 19 44.4 H11 A3 3 0 0 1 8 42 L5 24 A3 3 0 0 1 3 21 V9 A3 3 0 0 1 6 6 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M6 6 H24 A6 6 0 0 1 30 12 V18 A6 6 0 0 1 24 24 H19 L22 41 A3 3 0 0 1 19 44.4 H11 A3 3 0 0 1 8 42 L5 24 A3 3 0 0 1 3 21 V9 A3 3 0 0 1 6 6 Z" fill="#FF5263"/>
    <path d="M19 24.4 L23 28" fill="none" stroke="#c14256" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="beam">
    <path class="gap" d="M33.57 10.71 A1.8 1.8 0 0 1 32.43 7.29 L44.43 3.29 A1.8 1.8 0 0 1 45.57 6.71 Z"/>
    <path d="M33.57 10.71 A1.8 1.8 0 0 1 32.43 7.29 L44.43 3.29 A1.8 1.8 0 0 1 45.57 6.71 Z"/>
    <path class="gap" d="M34 16.8 A1.8 1.8 0 0 1 34 13.2 L45 13.2 A1.8 1.8 0 0 1 45 16.8 Z"/>
    <path d="M34 16.8 A1.8 1.8 0 0 1 34 13.2 L45 13.2 A1.8 1.8 0 0 1 45 16.8 Z"/>
    <path class="gap" d="M32.43 22.71 A1.8 1.8 0 0 1 33.57 19.29 L45.57 23.29 A1.8 1.8 0 0 1 44.43 26.71 Z"/>
    <path d="M32.43 22.71 A1.8 1.8 0 0 1 33.57 19.29 L45.57 23.29 A1.8 1.8 0 0 1 44.43 26.71 Z"/>
    </g>
    <g data-part="gun">
    <path class="gap" d="M6 6 H24 A6 6 0 0 1 30 12 V18 A6 6 0 0 1 24 24 H19 L22 41 A3 3 0 0 1 19 44.4 H11 A3 3 0 0 1 8 42 L5 24 A3 3 0 0 1 3 21 V9 A3 3 0 0 1 6 6 Z"/>
    <path d="M6 6 H24 A6 6 0 0 1 30 12 V18 A6 6 0 0 1 24 24 H19 L22 41 A3 3 0 0 1 19 44.4 H11 A3 3 0 0 1 8 42 L5 24 A3 3 0 0 1 3 21 V9 A3 3 0 0 1 6 6 Z"/>
    <path class="ko" d="M18.92 24.49 Q17.92 25.6 19.03 26.61 L20.8 28.2 Q21.92 29.2 22.92 28.09 L23.08 27.91 Q24.08 26.8 22.97 25.79 L21.2 24.2 Q20.08 23.2 19.08 24.31 Z"/>
    </g>`,
  line: `
    <g data-part="beam">
    <path class="s ac" d="M33.57 10.71 A1.8 1.8 0 0 1 32.43 7.29 L44.43 3.29 A1.8 1.8 0 0 1 45.57 6.71 Z"/>
    <path class="s ac" d="M34 16.8 A1.8 1.8 0 0 1 34 13.2 L45 13.2 A1.8 1.8 0 0 1 45 16.8 Z"/>
    <path class="s ac" d="M32.43 22.71 A1.8 1.8 0 0 1 33.57 19.29 L45.57 23.29 A1.8 1.8 0 0 1 44.43 26.71 Z"/>
    </g>
    <g data-part="gun">
    <path class="s" d="M6 6 H24 A6 6 0 0 1 30 12 V18 A6 6 0 0 1 24 24 H19 L22 41 A3 3 0 0 1 19 44.4 H11 A3 3 0 0 1 8 42 L5 24 A3 3 0 0 1 3 21 V9 A3 3 0 0 1 6 6 Z"/>
    <path d="M19 24.4 L23 28"/>
    </g>`,
  pen: { 0: "M32.72 9.09 L45.28 4.91", 1: "M33.7 15 L45.3 15", 2: "M32.72 20.91 L45.28 25.09", 3: [9.2, 7.4] },
  parts: { beam: null, gun: null },
  motion: [
    { verb: "pop", part: "beam", scale: 1.12, sfx: "beep" },
  ],
};
