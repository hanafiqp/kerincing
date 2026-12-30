// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "acorn", label: "Acorn", group: "Plants", story: "Drops from the oak", color: "#C98A3A", accent: "#8A5636",
  body: "wood", size: 0.1,
  glass: { front: ["nut"], back: ["cup", "stem"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="nut">
    <path class="sh" d="M9.6 21 H38.4 C38.4 33 32 40 24 45 C16 40 9.6 33 9.6 21 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M9.6 21 H38.4 C38.4 33 32 40 24 45 C16 40 9.6 33 9.6 21 Z" fill="#C98A3A"/>
    </g>
    <g data-part="cup">
    <path class="sh" d="M5.4 19 C5.4 11 13 7.4 24 7.4 C35 7.4 42.6 11 42.6 19 A3.4 3.4 0 0 1 39 22.6 H9 A3.4 3.4 0 0 1 5.4 19 Z" fill="#6a4534" transform="translate(0 1.6)"/>
    <path d="M5.4 19 C5.4 11 13 7.4 24 7.4 C35 7.4 42.6 11 42.6 19 A3.4 3.4 0 0 1 39 22.6 H9 A3.4 3.4 0 0 1 5.4 19 Z" fill="#8A5636"/>
    <path d="M16 12.4 L19 17 M24 11.4 L27 16.4 M32 12.4 L35 17" fill="none" stroke="#6a4534" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="stem">
    <path class="sh" d="M25.86 8.74 A2 2 0 0 1 22.14 7.26 L24.14 2.26 A2 2 0 0 1 27.86 3.74 Z" fill="#6a4534" transform="translate(0 1.6)"/>
    <path d="M25.86 8.74 A2 2 0 0 1 22.14 7.26 L24.14 2.26 A2 2 0 0 1 27.86 3.74 Z" fill="#8A5636"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="nut">
    <path class="gap" d="M9.6 21 H38.4 C38.4 33 32 40 24 45 C16 40 9.6 33 9.6 21 Z"/>
    <path d="M9.6 21 H38.4 C38.4 33 32 40 24 45 C16 40 9.6 33 9.6 21 Z"/>
    </g>
    <g data-part="cup">
    <path class="gap" d="M5.4 19 C5.4 11 13 7.4 24 7.4 C35 7.4 42.6 11 42.6 19 A3.4 3.4 0 0 1 39 22.6 H9 A3.4 3.4 0 0 1 5.4 19 Z"/>
    <path d="M5.4 19 C5.4 11 13 7.4 24 7.4 C35 7.4 42.6 11 42.6 19 A3.4 3.4 0 0 1 39 22.6 H9 A3.4 3.4 0 0 1 5.4 19 Z"/>
    <path class="ko" d="M15.91 12.46 Q14.82 13.17 15.53 14.26 L17.11 16.68 Q17.82 17.77 18.91 17.06 L19.09 16.94 Q20.18 16.23 19.47 15.14 L17.89 12.72 Q17.18 11.63 16.09 12.34 Z"/>
    <path class="ko" d="M23.91 11.45 Q22.8 12.12 23.46 13.24 L25.13 16.01 Q25.8 17.12 26.91 16.45 L27.09 16.35 Q28.2 15.68 27.54 14.56 L25.87 11.79 Q25.2 10.68 24.09 11.35 Z"/>
    <path class="ko" d="M31.91 12.46 Q30.82 13.17 31.53 14.26 L33.11 16.68 Q33.82 17.77 34.91 17.06 L35.09 16.94 Q36.18 16.23 35.47 15.14 L33.89 12.72 Q33.18 11.63 32.09 12.34 Z"/>
    </g>
    <g data-part="stem">
    <path class="gap" d="M25.86 8.74 A2 2 0 0 1 22.14 7.26 L24.14 2.26 A2 2 0 0 1 27.86 3.74 Z"/>
    <path d="M25.86 8.74 A2 2 0 0 1 22.14 7.26 L24.14 2.26 A2 2 0 0 1 27.86 3.74 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="nut">
    <path class="s" d="M9.6 21 H38.4 C38.4 33 32 40 24 45 C16 40 9.6 33 9.6 21 Z"/>
    </g>
    <g data-part="cup">
    <path class="s ac" d="M5.4 19 C5.4 11 13 7.4 24 7.4 C35 7.4 42.6 11 42.6 19 A3.4 3.4 0 0 1 39 22.6 H9 A3.4 3.4 0 0 1 5.4 19 Z"/>
    <path d="M16 12.4 L19 17 M24 11.4 L27 16.4 M32 12.4 L35 17"/>
    </g>
    <g data-part="stem">
    <path class="s ac" d="M25.86 8.74 A2 2 0 0 1 22.14 7.26 L24.14 2.26 A2 2 0 0 1 27.86 3.74 Z"/>
    </g>
    </g>`,
  pen: { 0: [38, 6.4], 1: [36.2, 6.5], 3: "M23.81 8.46 L26.19 2.54" },
  parts: { all: null, nut: "all", cup: "all", stem: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, 4], hold: 50, sfx: "chop" },
  ],
};
