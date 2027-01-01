// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "blood-bag", label: "Blood bag", group: "Medicine", story: "Thank you, stranger", color: "#FF5263", accent: "#7C8DB5",
  body: "rubber", size: 0.3,
  glass: { front: ["bag"], back: ["hook", "tube"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="hook">
    <path class="sh" d="M20 6.4 A2 2 0 0 1 20 2.4 L28 2.4 A2 2 0 0 1 28 6.4 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M20 6.4 A2 2 0 0 1 20 2.4 L28 2.4 A2 2 0 0 1 28 6.4 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="bag">
    <path class="sh" d="M14 7 H34 A5 5 0 0 1 39 12 V28 A7 7 0 0 1 32 35 H16 A7 7 0 0 1 9 28 V12 A5 5 0 0 1 14 7 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M14 7 H34 A5 5 0 0 1 39 12 V28 A7 7 0 0 1 32 35 H16 A7 7 0 0 1 9 28 V12 A5 5 0 0 1 14 7 Z" fill="#FF5263"/>
    <path d="M24 15 L24 26 M18.5 20.5 L29.5 20.5" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="tube">
    <path class="sh" d="M23.8 34 Q22.1 34 22.1 35.7 L22.1 39.9 Q22.1 42.9 25.1 42.9 L31.05 42.9 Q32.1 42.9 32.1 43.95 L32.1 43.95 Q32.1 45 33.15 45 L34.2 45 Q35.9 45 35.9 43.3 L35.9 42.05 Q35.9 39.1 32.95 39.1 L28.45 39.1 Q25.9 39.1 25.9 36.55 L25.9 35.7 Q25.9 34 24.2 34 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M23.8 34 Q22.1 34 22.1 35.7 L22.1 39.9 Q22.1 42.9 25.1 42.9 L31.05 42.9 Q32.1 42.9 32.1 43.95 L32.1 43.95 Q32.1 45 33.15 45 L34.2 45 Q35.9 45 35.9 43.3 L35.9 42.05 Q35.9 39.1 32.95 39.1 L28.45 39.1 Q25.9 39.1 25.9 36.55 L25.9 35.7 Q25.9 34 24.2 34 Z" fill="#7C8DB5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="hook">
    <path class="gap" d="M20 6.4 A2 2 0 0 1 20 2.4 L28 2.4 A2 2 0 0 1 28 6.4 Z"/>
    <path d="M20 6.4 A2 2 0 0 1 20 2.4 L28 2.4 A2 2 0 0 1 28 6.4 Z"/>
    </g>
    <g data-part="bag">
    <path class="gap" d="M14 7 H34 A5 5 0 0 1 39 12 V28 A7 7 0 0 1 32 35 H16 A7 7 0 0 1 9 28 V12 A5 5 0 0 1 14 7 Z"/>
    <path d="M14 7 H34 A5 5 0 0 1 39 12 V28 A7 7 0 0 1 32 35 H16 A7 7 0 0 1 9 28 V12 A5 5 0 0 1 14 7 Z"/>
    <path class="ko" d="M23.84 15 Q21.84 15 21.84 17 L21.84 24 Q21.84 26 23.84 26 L24.16 26 Q26.16 26 26.16 24 L26.16 17 Q26.16 15 24.16 15 Z"/>
    <path class="ko" d="M18.5 20.66 Q18.5 22.66 20.5 22.66 L27.5 22.66 Q29.5 22.66 29.5 20.66 L29.5 20.34 Q29.5 18.34 27.5 18.34 L20.5 18.34 Q18.5 18.34 18.5 20.34 Z"/>
    </g>
    <g data-part="tube">
    <path class="gap" d="M23.8 34 Q22.1 34 22.1 35.7 L22.1 39.9 Q22.1 42.9 25.1 42.9 L31.05 42.9 Q32.1 42.9 32.1 43.95 L32.1 43.95 Q32.1 45 33.15 45 L34.2 45 Q35.9 45 35.9 43.3 L35.9 42.05 Q35.9 39.1 32.95 39.1 L28.45 39.1 Q25.9 39.1 25.9 36.55 L25.9 35.7 Q25.9 34 24.2 34 Z"/>
    <path d="M23.8 34 Q22.1 34 22.1 35.7 L22.1 39.9 Q22.1 42.9 25.1 42.9 L31.05 42.9 Q32.1 42.9 32.1 43.95 L32.1 43.95 Q32.1 45 33.15 45 L34.2 45 Q35.9 45 35.9 43.3 L35.9 42.05 Q35.9 39.1 32.95 39.1 L28.45 39.1 Q25.9 39.1 25.9 36.55 L25.9 35.7 Q25.9 34 24.2 34 Z"/>
    </g>`,
  line: `
    <g data-part="hook">
    <path class="s ac" d="M20 6.4 A2 2 0 0 1 20 2.4 L28 2.4 A2 2 0 0 1 28 6.4 Z"/>
    </g>
    <g data-part="bag">
    <path class="s" d="M14 7 H34 A5 5 0 0 1 39 12 V28 A7 7 0 0 1 32 35 H16 A7 7 0 0 1 9 28 V12 A5 5 0 0 1 14 7 Z"/>
    <path d="M24 15 L24 26 M18.5 20.5 L29.5 20.5"/>
    </g>
    <g data-part="tube">
    <path class="s ac" d="M23.8 34 Q22.1 34 22.1 35.7 L22.1 39.9 Q22.1 42.9 25.1 42.9 L31.05 42.9 Q32.1 42.9 32.1 43.95 L32.1 43.95 Q32.1 45 33.15 45 L34.2 45 Q35.9 45 35.9 43.3 L35.9 42.05 Q35.9 39.1 32.95 39.1 L28.45 39.1 Q25.9 39.1 25.9 36.55 L25.9 35.7 Q25.9 34 24.2 34 Z"/>
    </g>`,
  pen: { 0: "M19.5 4.4 L28.5 4.4", 1: [29.6, 7.3], 3: "M24 34 L24 37.5 Q24 41 27.5 41 L32 41 Q34 41 34 43 L34 45" },
  parts: { hook: null, bag: null, tube: null },
  motion: [
    { verb: "slide", part: "tube", by: [0, 2.6], hold: 50, sfx: "drip" },
    { verb: "press", part: "bag", depth: 1.2, sfx: "none" },
  ],
};
