// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "trash-pedal", label: "Trash pedal", group: "Home things", story: "Lid flips up", color: "#16B8C4", accent: "#FF8A3D",
  body: "metal", size: 1,
  glass: { front: ["bin"], back: ["lid"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="lid">
    <path class="sh" d="M9 13 A15 9 0 0 1 39 13 V15 H9 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M9 13 A15 9 0 0 1 39 13 V15 H9 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="bin">
    <path class="sh" d="M10 17 H38 L36 40 A3.6 3.6 0 0 1 32.4 43.4 H15.6 A3.6 3.6 0 0 1 12 40 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M10 17 H38 L36 40 A3.6 3.6 0 0 1 32.4 43.4 H15.6 A3.6 3.6 0 0 1 12 40 Z" fill="#16B8C4"/>
    <path d="M18 24 L19 36 M30 24 L29 36" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="lid">
    <path class="gap" d="M9 13 A15 9 0 0 1 39 13 V15 H9 Z"/>
    <path d="M9 13 A15 9 0 0 1 39 13 V15 H9 Z"/>
    </g>
    <g data-part="bin">
    <path class="gap" d="M10 17 H38 L36 40 A3.6 3.6 0 0 1 32.4 43.4 H15.6 A3.6 3.6 0 0 1 12 40 Z"/>
    <path d="M10 17 H38 L36 40 A3.6 3.6 0 0 1 32.4 43.4 H15.6 A3.6 3.6 0 0 1 12 40 Z"/>
    <path class="ko" d="M17.88 24.01 Q16.39 24.13 16.51 25.63 L17.26 34.64 Q17.39 36.13 18.88 36.01 L19.12 35.99 Q20.61 35.87 20.49 34.37 L19.74 25.36 Q19.61 23.87 18.12 23.99 Z"/>
    <path class="ko" d="M29.88 23.99 Q28.39 23.87 28.26 25.36 L27.51 34.37 Q27.39 35.87 28.88 35.99 L29.12 36.01 Q30.61 36.13 30.74 34.64 L31.49 25.63 Q31.61 24.13 30.12 24.01 Z"/>
    </g>`,
  line: `
    <g data-part="lid">
    <path class="s ac" d="M9 13 A15 9 0 0 1 39 13 V15 H9 Z"/>
    </g>
    <g data-part="bin">
    <path class="s" d="M10 17 H38 L36 40 A3.6 3.6 0 0 1 32.4 43.4 H15.6 A3.6 3.6 0 0 1 12 40 Z"/>
    <path d="M18 24 L19 36 M30 24 L29 36"/>
    </g>`,
  pen: { 0: [26.6, 6.2], 1: [33.2, 7.1] },
  parts: { lid: null, bin: null },
  motion: [
    { verb: "slide", part: "lid", by: [0, -4], hold: 160, sfx: "clasp" },
  ],
};
