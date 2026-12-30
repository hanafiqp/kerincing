// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ice-pop", label: "Ice pop", group: "Food", story: "Drips in the sun", color: "#16B8C4", accent: "#E9B872",
  body: "water", size: 0.2,
  glass: { front: ["pop"], back: ["stick"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="stick">
    <path class="sh" d="M23.8 32 H24.2 A3.2 3.2 0 0 1 27.4 35.2 V41.8 A3.2 3.2 0 0 1 24.2 45 H23.8 A3.2 3.2 0 0 1 20.6 41.8 V35.2 A3.2 3.2 0 0 1 23.8 32 Z" fill="#b18d61" transform="translate(0 1.6)"/>
    <path d="M23.8 32 H24.2 A3.2 3.2 0 0 1 27.4 35.2 V41.8 A3.2 3.2 0 0 1 24.2 45 H23.8 A3.2 3.2 0 0 1 20.6 41.8 V35.2 A3.2 3.2 0 0 1 23.8 32 Z" fill="#E9B872"/>
    </g>
    <g data-part="pop">
    <path class="sh" d="M11 17 A13 13 0 0 1 37 17 V31 A4 4 0 0 1 33 35 H15 A4 4 0 0 1 11 31 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M11 17 A13 13 0 0 1 37 17 V31 A4 4 0 0 1 33 35 H15 A4 4 0 0 1 11 31 Z" fill="#16B8C4"/>
    <path d="M19 16 L19 27 M29 16 L29 27" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="stick">
    <path class="gap" d="M23.8 32 H24.2 A3.2 3.2 0 0 1 27.4 35.2 V41.8 A3.2 3.2 0 0 1 24.2 45 H23.8 A3.2 3.2 0 0 1 20.6 41.8 V35.2 A3.2 3.2 0 0 1 23.8 32 Z"/>
    <path d="M23.8 32 H24.2 A3.2 3.2 0 0 1 27.4 35.2 V41.8 A3.2 3.2 0 0 1 24.2 45 H23.8 A3.2 3.2 0 0 1 20.6 41.8 V35.2 A3.2 3.2 0 0 1 23.8 32 Z"/>
    </g>
    <g data-part="pop">
    <path class="gap" d="M11 17 A13 13 0 0 1 37 17 V31 A4 4 0 0 1 33 35 H15 A4 4 0 0 1 11 31 Z"/>
    <path d="M11 17 A13 13 0 0 1 37 17 V31 A4 4 0 0 1 33 35 H15 A4 4 0 0 1 11 31 Z"/>
    <path class="ko" d="M18.86 16 Q17.16 16 17.16 17.7 L17.16 25.3 Q17.16 27 18.86 27 L19.14 27 Q20.84 27 20.84 25.3 L20.84 17.7 Q20.84 16 19.14 16 Z"/>
    <path class="ko" d="M28.86 16 Q27.16 16 27.16 17.7 L27.16 25.3 Q27.16 27 28.86 27 L29.14 27 Q30.84 27 30.84 25.3 L30.84 17.7 Q30.84 16 29.14 16 Z"/>
    </g>`,
  line: `
    <g data-part="stick">
    <path class="s ac" d="M23.8 32 H24.2 A3.2 3.2 0 0 1 27.4 35.2 V41.8 A3.2 3.2 0 0 1 24.2 45 H23.8 A3.2 3.2 0 0 1 20.6 41.8 V35.2 A3.2 3.2 0 0 1 23.8 32 Z"/>
    </g>
    <g data-part="pop">
    <path class="s" d="M11 17 A13 13 0 0 1 37 17 V31 A4 4 0 0 1 33 35 H15 A4 4 0 0 1 11 31 Z"/>
    <path d="M19 16 L19 27 M29 16 L29 27"/>
    </g>`,
  pen: { 1: [30.2, 7] },
  parts: { stick: null, pop: null },
  motion: [
    { verb: "slide", part: "pop", by: [0, 2.4], hold: 50, sfx: "ice" },
  ],
};
