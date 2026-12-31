// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "salak", label: "Salak", group: "Fruit basket", story: "Snakeskin peels away", color: "#A9683A", accent: "#FFBE2E",
  body: "plant", size: 0.1,
  glass: { front: ["fruit"], back: ["flesh"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="flesh">
    <path class="sh" d="M20 32 A10 10 0 1 0 40 32 A10 10 0 1 0 20 32 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M20 32 A10 10 0 1 0 40 32 A10 10 0 1 0 20 32 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="fruit">
    <path class="sh" d="M21 3 C29 11 35 21 33 31 C31 40 25 44 19 44 C11 44 6 38 6 30 C6 19 13 9 21 3 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M21 3 C29 11 35 21 33 31 C31 40 25 44 19 44 C11 44 6 38 6 30 C6 19 13 9 21 3 Z" fill="#A9683A"/>
    <path d="M14 22 L19 26 L25 22 M11 31 L17 35 L23 31 M18 14 L21 16" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="flesh">
    <path class="gap" d="M20 32 A10 10 0 1 0 40 32 A10 10 0 1 0 20 32 Z"/>
    <path d="M20 32 A10 10 0 1 0 40 32 A10 10 0 1 0 20 32 Z"/>
    </g>
    <g data-part="fruit">
    <path class="gap" d="M21 3 C29 11 35 21 33 31 C31 40 25 44 19 44 C11 44 6 38 6 30 C6 19 13 9 21 3 Z"/>
    <path d="M21 3 C29 11 35 21 33 31 C31 40 25 44 19 44 C11 44 6 38 6 30 C6 19 13 9 21 3 Z"/>
    <path class="ko" d="M13.93 22.09 Q13.06 23.18 14.15 24.06 L18.29 27.37 Q18.92 27.87 19.58 27.43 L24.67 24.03 Q25.84 23.26 25.06 22.09 L24.94 21.91 Q24.16 20.74 23 21.52 L19.75 23.68 Q19.08 24.13 18.46 23.63 L16.04 21.69 Q14.94 20.82 14.07 21.91 Z"/>
    <path class="ko" d="M10.94 31.09 Q10.16 32.26 11.33 33.03 L16.33 36.37 Q17 36.82 17.67 36.37 L22.67 33.03 Q23.84 32.26 23.06 31.09 L22.94 30.91 Q22.16 29.74 21 30.52 L17.67 32.74 Q17 33.18 16.33 32.74 L13 30.52 Q11.84 29.74 11.06 30.91 Z"/>
    <path class="ko" d="M17.94 14.09 Q17.16 15.26 18.33 16.03 L19 16.48 Q20.16 17.26 20.94 16.09 L21.06 15.91 Q21.84 14.74 20.67 13.97 L20 13.52 Q18.84 12.74 18.06 13.91 Z"/>
    </g>`,
  line: `
    <g data-part="flesh">
    <path class="s ac" d="M20 32 A10 10 0 1 0 40 32 A10 10 0 1 0 20 32 Z"/>
    </g>
    <g data-part="fruit">
    <path class="s" d="M21 3 C29 11 35 21 33 31 C31 40 25 44 19 44 C11 44 6 38 6 30 C6 19 13 9 21 3 Z"/>
    <path d="M14 22 L19 26 L25 22 M11 31 L17 35 L23 31 M18 14 L21 16"/>
    </g>`,
  pen: { 1: [8, 7.3] },
  parts: { flesh: null, fruit: null },
  motion: [
    { verb: "slide", part: "flesh", by: [3, 1], hold: 50, sfx: "crunch" },
  ],
};
