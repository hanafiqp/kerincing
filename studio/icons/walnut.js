// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "walnut", label: "Walnut", group: "Snacks & sweets", story: "Cracks in half", color: "#A9683A", accent: "#FFBE2E",
  body: "wood", size: 0.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="nut">
    <path class="sh" d="M24 4 C35 4 42 13 42 25 C42 37 34 44 24 44 C14 44 6 37 6 25 C6 13 13 4 24 4 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M24 4 C35 4 42 13 42 25 C42 37 34 44 24 44 C14 44 6 37 6 25 C6 13 13 4 24 4 Z" fill="#A9683A"/>
    <path d="M24 6 L24 42 M17 14 L13 20 L17 26 L13 32 M31 14 L35 20 L31 26 L35 32" fill="none" stroke="#FFE3B0" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="nut">
    <path class="gap" d="M24 4 C35 4 42 13 42 25 C42 37 34 44 24 44 C14 44 6 37 6 25 C6 13 13 4 24 4 Z"/>
    <path d="M24 4 C35 4 42 13 42 25 C42 37 34 44 24 44 C14 44 6 37 6 25 C6 13 13 4 24 4 Z"/>
    <path class="ko" d="M23.89 6 Q22.49 6 22.49 7.4 L22.49 40.6 Q22.49 42 23.89 42 L24.11 42 Q25.51 42 25.51 40.6 L25.51 7.4 Q25.51 6 24.11 6 Z"/>
    <path class="ko" d="M16.91 13.94 Q15.74 13.16 14.97 14.33 L11.63 19.33 Q11.18 20 11.63 20.67 L14.74 25.33 Q15.18 26 14.74 26.67 L12.52 30 Q11.74 31.16 12.91 31.94 L13.09 32.06 Q14.26 32.84 15.03 31.67 L18.37 26.67 Q18.82 26 18.37 25.33 L15.26 20.67 Q14.82 20 15.26 19.33 L17.48 16 Q18.26 14.84 17.09 14.06 Z"/>
    <path class="ko" d="M30.91 14.06 Q29.74 14.84 30.52 16 L32.74 19.33 Q33.18 20 32.74 20.67 L29.63 25.33 Q29.18 26 29.63 26.67 L32.97 31.67 Q33.74 32.84 34.91 32.06 L35.09 31.94 Q36.26 31.16 35.48 30 L33.26 26.67 Q32.82 26 33.26 25.33 L36.37 20.67 Q36.82 20 36.37 19.33 L33.03 14.33 Q32.26 13.16 31.09 13.94 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="nut">
    <path class="s" d="M24 4 C35 4 42 13 42 25 C42 37 34 44 24 44 C14 44 6 37 6 25 C6 13 13 4 24 4 Z"/>
    <path d="M24 6 L24 42 M17 14 L13 20 L17 26 L13 32 M31 14 L35 20 L31 26 L35 32"/>
    </g>
    </g>`,
  pen: { 0: [14.6, 7.4] },
  parts: { all: null, nut: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.4, sfx: "crack" },
  ],
};
