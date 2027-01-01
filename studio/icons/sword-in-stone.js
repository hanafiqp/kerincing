// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sword-in-stone", label: "Sword in stone", group: "Tales & fantasy", story: "Anybody else want to try", color: "#7C8DB5", accent: "#FFBE2E",
  body: "stone", size: 3,
  glass: { front: ["stone"], back: ["sword"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sword">
    <path class="sh" d="M21 17 H27 V31 H21 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M21 17 H27 V31 H21 Z" fill="#FFBE2E"/>
    <path class="sh" d="M14 17.9 A2.5 2.5 0 0 1 14 12.9 L34 12.9 A2.5 2.5 0 0 1 34 17.9 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M14 17.9 A2.5 2.5 0 0 1 14 12.9 L34 12.9 A2.5 2.5 0 0 1 34 17.9 Z" fill="#FFBE2E"/>
    <path class="sh" d="M21.7 6 A2.3 2.3 0 0 1 26.3 6 L26.3 14 A2.3 2.3 0 0 1 21.7 14 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M21.7 6 A2.3 2.3 0 0 1 26.3 6 L26.3 14 A2.3 2.3 0 0 1 21.7 14 Z" fill="#FFBE2E"/>
    <path class="sh" d="M20.6 5 A3.4 3.4 0 1 0 27.4 5 A3.4 3.4 0 1 0 20.6 5 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M20.6 5 A3.4 3.4 0 1 0 27.4 5 A3.4 3.4 0 1 0 20.6 5 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="stone">
    <path class="sh" d="M5 41 L9 30 L17 26 H32 L40 31 L44 41 A3 3 0 0 1 41 44.6 H8 A3 3 0 0 1 5 41 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M5 41 L9 30 L17 26 H32 L40 31 L44 41 A3 3 0 0 1 41 44.6 H8 A3 3 0 0 1 5 41 Z" fill="#7C8DB5"/>
    <path d="M13 37 L19 34 M28 32 L33 36" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sword">
    <path class="gap" d="M21 17 H27 V31 H21 Z"/>
    <path d="M21 17 H27 V31 H21 Z"/>
    <path class="gap" d="M14 17.9 A2.5 2.5 0 0 1 14 12.9 L34 12.9 A2.5 2.5 0 0 1 34 17.9 Z"/>
    <path d="M14 17.9 A2.5 2.5 0 0 1 14 12.9 L34 12.9 A2.5 2.5 0 0 1 34 17.9 Z"/>
    <path class="gap" d="M21.7 6 A2.3 2.3 0 0 1 26.3 6 L26.3 14 A2.3 2.3 0 0 1 21.7 14 Z"/>
    <path d="M21.7 6 A2.3 2.3 0 0 1 26.3 6 L26.3 14 A2.3 2.3 0 0 1 21.7 14 Z"/>
    <path class="gap" d="M20.6 5 A3.4 3.4 0 1 0 27.4 5 A3.4 3.4 0 1 0 20.6 5 Z"/>
    <path d="M20.6 5 A3.4 3.4 0 1 0 27.4 5 A3.4 3.4 0 1 0 20.6 5 Z"/>
    </g>
    <g data-part="stone">
    <path class="gap" d="M5 41 L9 30 L17 26 H32 L40 31 L44 41 A3 3 0 0 1 41 44.6 H8 A3 3 0 0 1 5 41 Z"/>
    <path d="M5 41 L9 30 L17 26 H32 L40 31 L44 41 A3 3 0 0 1 41 44.6 H8 A3 3 0 0 1 5 41 Z"/>
    <path class="ko" d="M13.06 37.11 Q13.77 38.55 15.2 37.83 L18.34 36.26 Q19.77 35.55 19.06 34.11 L18.94 33.89 Q18.23 32.45 16.8 33.17 L13.66 34.74 Q12.23 35.45 12.94 36.89 Z"/>
    <path class="ko" d="M27.92 32.1 Q26.92 33.35 28.17 34.35 L30.67 36.35 Q31.92 37.35 32.92 36.1 L33.08 35.9 Q34.08 34.65 32.83 33.65 L30.33 31.65 Q29.08 30.65 28.08 31.9 Z"/>
    </g>`,
  line: `
    <g data-part="sword">
    <path class="s ac" d="M21 17 H27 V31 H21 Z"/>
    <path class="s ac" d="M14 17.9 A2.5 2.5 0 0 1 14 12.9 L34 12.9 A2.5 2.5 0 0 1 34 17.9 Z"/>
    <path class="s ac" d="M21.7 6 A2.3 2.3 0 0 1 26.3 6 L26.3 14 A2.3 2.3 0 0 1 21.7 14 Z"/>
    <path class="s ac" d="M20.6 5 A3.4 3.4 0 1 0 27.4 5 A3.4 3.4 0 1 0 20.6 5 Z"/>
    </g>
    <g data-part="stone">
    <path class="s" d="M5 41 L9 30 L17 26 H32 L40 31 L44 41 A3 3 0 0 1 41 44.6 H8 A3 3 0 0 1 5 41 Z"/>
    <path d="M13 37 L19 34 M28 32 L33 36"/>
    </g>`,
  pen: { 0: "M24 18.3 L24 29.7", 1: "M13 15.4 L35 15.4", 2: "M24 5.2 L24 14.8", 4: [36.2, 7] },
  parts: { sword: null, stone: null },
  motion: [
    { verb: "slide", part: "sword", by: [0, -4], hold: 120, sfx: "clink" },
  ],
};
