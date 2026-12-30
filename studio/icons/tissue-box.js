// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tissue-box", label: "Tissue box", group: "Home & furniture", story: "Pulls one out", color: "#16B8C4", accent: "#C9D6EE",
  body: "paper", size: 0.2,
  glass: { front: ["box"], back: ["tissue"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="tissue">
    <path class="sh" d="M15 21 C12 13 17 11 17 5 C21 8 24 4 27 7 C31 3 34 8 33 12 C32 16 33 18 33 21 Z" fill="#99a4bd" transform="translate(0 1.6)"/>
    <path d="M15 21 C12 13 17 11 17 5 C21 8 24 4 27 7 C31 3 34 8 33 12 C32 16 33 18 33 21 Z" fill="#C9D6EE"/>
    </g>
    <g data-part="box">
    <path class="sh" d="M8 20 H40 A4 4 0 0 1 44 24 V40 A4 4 0 0 1 40 44 H8 A4 4 0 0 1 4 40 V24 A4 4 0 0 1 8 20 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M8 20 H40 A4 4 0 0 1 44 24 V40 A4 4 0 0 1 40 44 H8 A4 4 0 0 1 4 40 V24 A4 4 0 0 1 8 20 Z" fill="#16B8C4"/>
    <path d="M12 20 H36 C34 26 14 26 12 20 Z" fill="#cceff2"/>
    <path d="M12 36 L36 36" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="tissue">
    <path class="gap" d="M15 21 C12 13 17 11 17 5 C21 8 24 4 27 7 C31 3 34 8 33 12 C32 16 33 18 33 21 Z"/>
    <path d="M15 21 C12 13 17 11 17 5 C21 8 24 4 27 7 C31 3 34 8 33 12 C32 16 33 18 33 21 Z"/>
    </g>
    <g data-part="box">
    <path class="gap" d="M8 20 H40 A4 4 0 0 1 44 24 V40 A4 4 0 0 1 40 44 H8 A4 4 0 0 1 4 40 V24 A4 4 0 0 1 8 20 Z"/>
    <path d="M8 20 H40 A4 4 0 0 1 44 24 V40 A4 4 0 0 1 40 44 H8 A4 4 0 0 1 4 40 V24 A4 4 0 0 1 8 20 Z"/>
    <path class="ko" d="M12 20 H36 C34 26 14 26 12 20 Z"/>
    <path class="ko" d="M12 36.1 Q12 37.4 13.3 37.4 L34.7 37.4 Q36 37.4 36 36.1 L36 35.9 Q36 34.6 34.7 34.6 L13.3 34.6 Q12 34.6 12 35.9 Z"/>
    </g>`,
  line: `
    <g data-part="tissue">
    <path class="s ac" d="M15 21 C12 13 17 11 17 5 C21 8 24 4 27 7 C31 3 34 8 33 12 C32 16 33 18 33 21 Z"/>
    </g>
    <g data-part="box">
    <path class="s" d="M8 20 H40 A4 4 0 0 1 44 24 V40 A4 4 0 0 1 40 44 H8 A4 4 0 0 1 4 40 V24 A4 4 0 0 1 8 20 Z"/>
    <path class="s lt" d="M12 20 H36 C34 26 14 26 12 20 Z"/>
    <path d="M12 36 L36 36"/>
    </g>`,
  pen: { 1: [39.8, 7.4], 2: "M34.8 21.59 L29.47 21.92 Q24.14 22.25 18.81 21.93 L13.21 21.6" },
  parts: { tissue: null, box: null },
  motion: [
    { verb: "slide", part: "tissue", by: [0, -4], hold: 50, sfx: "rustle" },
  ],
};
