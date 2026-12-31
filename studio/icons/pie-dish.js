// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pie-dish", label: "Pie dish", group: "More food", story: "Smells like Sunday", color: "#FFBE2E", accent: "#FF5263",
  body: "food", size: 0.7,
  glass: { front: ["crust"], back: ["dish"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="dish">
    <path class="sh" d="M4 28 H44 L39 41 A3 3 0 0 1 36 43 H12 A3 3 0 0 1 9 41 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M4 28 H44 L39 41 A3 3 0 0 1 36 43 H12 A3 3 0 0 1 9 41 Z" fill="#FF5263"/>
    </g>
    <g data-part="crust">
    <path class="sh" d="M3.6 27 A4 4 0 0 1 6 21 C8 13 15 9 24 9 C33 9 40 13 42 21 A4 4 0 0 1 44.4 27 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M3.6 27 A4 4 0 0 1 6 21 C8 13 15 9 24 9 C33 9 40 13 42 21 A4 4 0 0 1 44.4 27 Z" fill="#FFBE2E"/>
    <path d="M18 15 L17 21 M24 14 L24 21 M30 15 L31 21" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="dish">
    <path class="gap" d="M4 28 H44 L39 41 A3 3 0 0 1 36 43 H12 A3 3 0 0 1 9 41 Z"/>
    <path d="M4 28 H44 L39 41 A3 3 0 0 1 36 43 H12 A3 3 0 0 1 9 41 Z"/>
    </g>
    <g data-part="crust">
    <path class="gap" d="M3.6 27 A4 4 0 0 1 6 21 C8 13 15 9 24 9 C33 9 40 13 42 21 A4 4 0 0 1 44.4 27 Z"/>
    <path d="M3.6 27 A4 4 0 0 1 6 21 C8 13 15 9 24 9 C33 9 40 13 42 21 A4 4 0 0 1 44.4 27 Z"/>
    <path class="ko" d="M17.88 14.98 Q16.4 14.73 16.16 16.21 L15.65 19.25 Q15.4 20.73 16.88 20.98 L17.12 21.02 Q18.6 21.27 18.84 19.79 L19.35 16.75 Q19.6 15.27 18.12 15.02 Z"/>
    <path class="ko" d="M23.88 14 Q22.38 14 22.38 15.5 L22.38 19.5 Q22.38 21 23.88 21 L24.12 21 Q25.62 21 25.62 19.5 L25.62 15.5 Q25.62 14 24.12 14 Z"/>
    <path class="ko" d="M29.88 15.02 Q28.4 15.27 28.65 16.75 L29.16 19.79 Q29.4 21.27 30.88 21.02 L31.12 20.98 Q32.6 20.73 32.35 19.25 L31.84 16.21 Q31.6 14.73 30.12 14.98 Z"/>
    </g>`,
  line: `
    <g data-part="dish">
    <path class="s ac" d="M4 28 H44 L39 41 A3 3 0 0 1 36 43 H12 A3 3 0 0 1 9 41 Z"/>
    </g>
    <g data-part="crust">
    <path class="s" d="M3.6 27 A4 4 0 0 1 6 21 C8 13 15 9 24 9 C33 9 40 13 42 21 A4 4 0 0 1 44.4 27 Z"/>
    <path d="M18 15 L17 21 M24 14 L24 21 M30 15 L31 21"/>
    </g>`,
  pen: { 0: [44.6, 7], 1: [42.8, 7.1] },
  parts: { dish: null, crust: null },
  motion: [
    { verb: "press", part: "crust", depth: 2, sfx: "crunch" },
  ],
};
