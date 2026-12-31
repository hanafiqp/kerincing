// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "horse-saddle", label: "Horse saddle", group: "Outdoors & workshop", story: "Ready to ride", color: "#A9683A", accent: "#A3B1CC",
  body: "leather", size: 1,
  glass: { front: ["saddle"], back: ["strap"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="strap">
    <path class="sh" d="M25.2 26 A1.8 1.8 0 0 1 28.8 26 L28.8 36 A1.8 1.8 0 0 1 25.2 36 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M25.2 26 A1.8 1.8 0 0 1 28.8 26 L28.8 36 A1.8 1.8 0 0 1 25.2 36 Z" fill="#A3B1CC"/>
    <path class="sh" d="M21.6 40 A5.4 5.4 0 1 0 32.4 40 A5.4 5.4 0 1 0 21.6 40 Z M27 37.6 A2.4 2.4 0 1 1 27 42.4 A2.4 2.4 0 1 1 27 37.6 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M21.6 40 A5.4 5.4 0 1 0 32.4 40 A5.4 5.4 0 1 0 21.6 40 Z M27 37.6 A2.4 2.4 0 1 1 27 42.4 A2.4 2.4 0 1 1 27 37.6 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="saddle">
    <path class="sh" d="M4 13 C5 8 11 7 14 12 C18 17 28 18 34 12 C37 9 41 5 44 8 C47 12 43 19 39 23 L37 34 A3 3 0 0 1 34 36 H25 L20 27 C12 26 4 21 4 13 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M4 13 C5 8 11 7 14 12 C18 17 28 18 34 12 C37 9 41 5 44 8 C47 12 43 19 39 23 L37 34 A3 3 0 0 1 34 36 H25 L20 27 C12 26 4 21 4 13 Z" fill="#A9683A"/>
    <path d="M17 21 L27 22.6 L33 20" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="strap">
    <path class="gap" d="M25.2 26 A1.8 1.8 0 0 1 28.8 26 L28.8 36 A1.8 1.8 0 0 1 25.2 36 Z"/>
    <path d="M25.2 26 A1.8 1.8 0 0 1 28.8 26 L28.8 36 A1.8 1.8 0 0 1 25.2 36 Z"/>
    <path class="gap" d="M21.6 40 A5.4 5.4 0 1 0 32.4 40 A5.4 5.4 0 1 0 21.6 40 Z M27 37.6 A2.4 2.4 0 1 1 27 42.4 A2.4 2.4 0 1 1 27 37.6 Z"/>
    <path d="M21.6 40 A5.4 5.4 0 1 0 32.4 40 A5.4 5.4 0 1 0 21.6 40 Z M27 37.6 A2.4 2.4 0 1 1 27 42.4 A2.4 2.4 0 1 1 27 37.6 Z"/>
    </g>
    <g data-part="saddle">
    <path class="gap" d="M4 13 C5 8 11 7 14 12 C18 17 28 18 34 12 C37 9 41 5 44 8 C47 12 43 19 39 23 L37 34 A3 3 0 0 1 34 36 H25 L20 27 C12 26 4 21 4 13 Z"/>
    <path d="M4 13 C5 8 11 7 14 12 C18 17 28 18 34 12 C37 9 41 5 44 8 C47 12 43 19 39 23 L37 34 A3 3 0 0 1 34 36 H25 L20 27 C12 26 4 21 4 13 Z"/>
    <path class="ko" d="M16.98 21.11 Q16.76 22.49 18.14 22.71 L26.41 24.04 Q27.2 24.16 27.93 23.84 L32.32 21.94 Q33.6 21.39 33.04 20.1 L32.96 19.9 Q32.4 18.61 31.11 19.17 L27.54 20.72 Q26.8 21.04 26.01 20.91 L18.62 19.73 Q17.24 19.51 17.02 20.89 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="strap">
    <path class="s ac" d="M25.2 26 A1.8 1.8 0 0 1 28.8 26 L28.8 36 A1.8 1.8 0 0 1 25.2 36 Z"/>
    <path class="s ac" d="M21.6 40 A5.4 5.4 0 1 0 32.4 40 A5.4 5.4 0 1 0 21.6 40 Z M27 37.6 A2.4 2.4 0 1 1 27 42.4 A2.4 2.4 0 1 1 27 37.6 Z"/>
    </g>
    <g data-part="saddle">
    <path class="s" d="M4 13 C5 8 11 7 14 12 C18 17 28 18 34 12 C37 9 41 5 44 8 C47 12 43 19 39 23 L37 34 A3 3 0 0 1 34 36 H25 L20 27 C12 26 4 21 4 13 Z"/>
    <path d="M17 21 L27 22.6 L33 20"/>
    </g>
    </g>`,
  pen: { 0: "M27 25.7 L27 36.3", 1: "M27.94 36.24 Q28.37 36.35 28.77 36.55 Q29.16 36.75 29.47 37.06 L29.68 37.27 Q30.21 37.78 30.5 38.45 L30.53 38.52 Q30.8 39.12 30.84 39.78 Q30.87 40.44 30.68 41.07 L30.63 41.21 Q30.44 41.84 30.03 42.36 Q29.62 42.88 29.06 43.23 L28.75 43.42 Q28.37 43.65 27.94 43.76 Q27.52 43.87 27.07 43.87 L26.93 43.87 Q26.48 43.87 26.06 43.76 Q25.63 43.65 25.23 43.45 Q24.84 43.25 24.53 42.94 L24.32 42.73 Q23.79 42.22 23.5 41.55 L23.47 41.48 Q23.2 40.88 23.16 40.22 Q23.13 39.56 23.32 38.93 L23.37 38.79 Q23.56 38.16 23.97 37.64 Q24.38 37.12 24.94 36.77 L25.25 36.58 Q25.63 36.35 26.06 36.24 Q26.48 36.13 26.93 36.13 L27.07 36.13 Q27.52 36.13 27.94 36.24 Z", 2: [52.4, 7.4] },
  parts: { all: null, strap: "all", saddle: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, sfx: "boot" },
  ],
};
