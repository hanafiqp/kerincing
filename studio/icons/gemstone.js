// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "gemstone", label: "Gemstone", group: "Lab & physics", story: "Catches the light", color: "#16B8C4",
  body: "glass", size: 0.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="gem">
    <path class="sh" d="M11.34 9 Q13 7 15.6 7 L32.4 7 Q35 7 36.66 9 L43.34 17 Q45 19 43.29 20.96 L25.71 41.04 Q24 43 22.29 41.04 L4.71 20.96 Q3 19 4.66 17 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M11.34 9 Q13 7 15.6 7 L32.4 7 Q35 7 36.66 9 L43.34 17 Q45 19 43.29 20.96 L25.71 41.04 Q24 43 22.29 41.04 L4.71 20.96 Q3 19 4.66 17 Z" fill="#16B8C4"/>
    <path d="M5 19 L43 19 M17 19 L24 40 M31 19 L24 40 M17 19 L24 8 M31 19 L24 8" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="gem">
    <path class="gap" d="M11.34 9 Q13 7 15.6 7 L32.4 7 Q35 7 36.66 9 L43.34 17 Q45 19 43.29 20.96 L25.71 41.04 Q24 43 22.29 41.04 L4.71 20.96 Q3 19 4.66 17 Z"/>
    <path d="M11.34 9 Q13 7 15.6 7 L32.4 7 Q35 7 36.66 9 L43.34 17 Q45 19 43.29 20.96 L25.71 41.04 Q24 43 22.29 41.04 L4.71 20.96 Q3 19 4.66 17 Z"/>
    <path class="ko" d="M5 19.1 Q5 20.3 6.2 20.3 L41.8 20.3 Q43 20.3 43 19.1 L43 18.9 Q43 17.7 41.8 17.7 L6.2 17.7 Q5 17.7 5 18.9 Z"/>
    <path class="ko" d="M16.91 19.03 Q15.77 19.41 16.15 20.55 L22.39 39.27 Q22.77 40.41 23.91 40.03 L24.09 39.97 Q25.23 39.59 24.85 38.45 L18.61 19.73 Q18.23 18.59 17.09 18.97 Z"/>
    <path class="ko" d="M30.91 18.97 Q29.77 18.59 29.39 19.73 L23.15 38.45 Q22.77 39.59 23.91 39.97 L24.09 40.03 Q25.23 40.41 25.61 39.27 L31.85 20.55 Q32.23 19.41 31.09 19.03 Z"/>
    <path class="ko" d="M17.08 19.05 Q18.09 19.7 18.74 18.68 L24.45 9.71 Q25.09 8.7 24.08 8.05 L23.92 7.95 Q22.91 7.3 22.26 8.32 L16.55 17.29 Q15.91 18.3 16.92 18.95 Z"/>
    <path class="ko" d="M31.08 18.95 Q32.09 18.3 31.45 17.29 L25.74 8.32 Q25.09 7.3 24.08 7.95 L23.92 8.05 Q22.91 8.7 23.55 9.71 L29.26 18.68 Q29.91 19.7 30.92 19.05 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="gem">
    <path class="s" d="M11.34 9 Q13 7 15.6 7 L32.4 7 Q35 7 36.66 9 L43.34 17 Q45 19 43.29 20.96 L25.71 41.04 Q24 43 22.29 41.04 L4.71 20.96 Q3 19 4.66 17 Z"/>
    <path d="M5 19 L43 19 M17 19 L24 40 M31 19 L24 40 M17 19 L24 8 M31 19 L24 8"/>
    </g>
    </g>`,
  pen: { 0: [26.6, 7.4] },
  parts: { all: null, gem: "all" },
  motion: [
    { verb: "pop", part: "all", scale: 1.1, sfx: "sparkle" },
  ],
};
