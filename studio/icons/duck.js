// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "duck", label: "Duck", group: "Wild animals", story: "Dabbles", color: "#FFBE2E", accent: "#FF8A3D",
  body: "creature", size: 0.5,
  glass: { front: ["body"], back: ["beak"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="beak">
    <path class="sh" d="M15 13 L4.6 14 A2 2 0 0 0 4.4 18 L15 20 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M15 13 L4.6 14 A2 2 0 0 0 4.4 18 L15 20 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M23 5 A9.4 9.4 0 0 1 32.4 14.4 C32.4 18 30.6 20 30.4 22.4 C35 23.4 40 21.4 43.6 17.4 C46 27 42.6 41.6 27 41.6 C16 41.6 9.4 36 9.4 29 C9.4 24.6 13 22.6 15 21 A9.4 9.4 0 0 1 23 5 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M23 5 A9.4 9.4 0 0 1 32.4 14.4 C32.4 18 30.6 20 30.4 22.4 C35 23.4 40 21.4 43.6 17.4 C46 27 42.6 41.6 27 41.6 C16 41.6 9.4 36 9.4 29 C9.4 24.6 13 22.6 15 21 A9.4 9.4 0 0 1 23 5 Z" fill="#FFBE2E"/>
    <path d="M24 29 L29 33.4 L35 30.4" fill="none" stroke="#c1922f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="21" cy="13.4" r="2" fill="#c1922f"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="beak">
    <path class="gap" d="M15 13 L4.6 14 A2 2 0 0 0 4.4 18 L15 20 Z"/>
    <path d="M15 13 L4.6 14 A2 2 0 0 0 4.4 18 L15 20 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M23 5 A9.4 9.4 0 0 1 32.4 14.4 C32.4 18 30.6 20 30.4 22.4 C35 23.4 40 21.4 43.6 17.4 C46 27 42.6 41.6 27 41.6 C16 41.6 9.4 36 9.4 29 C9.4 24.6 13 22.6 15 21 A9.4 9.4 0 0 1 23 5 Z"/>
    <path d="M23 5 A9.4 9.4 0 0 1 32.4 14.4 C32.4 18 30.6 20 30.4 22.4 C35 23.4 40 21.4 43.6 17.4 C46 27 42.6 41.6 27 41.6 C16 41.6 9.4 36 9.4 29 C9.4 24.6 13 22.6 15 21 A9.4 9.4 0 0 1 23 5 Z"/>
    <path class="ko" d="M23.93 29.08 Q23.07 30.05 24.05 30.91 L28.18 34.55 Q28.78 35.08 29.5 34.72 L34.47 32.24 Q35.63 31.66 35.05 30.49 L34.95 30.31 Q34.37 29.14 33.21 29.73 L29.93 31.36 Q29.22 31.72 28.62 31.19 L25.9 28.8 Q24.93 27.95 24.07 28.92 Z"/>
    <circle class="ko" cx="21" cy="13.4" r="2"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="beak">
    <path class="s ac" d="M15 13 L4.6 14 A2 2 0 0 0 4.4 18 L15 20 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M23 5 A9.4 9.4 0 0 1 32.4 14.4 C32.4 18 30.6 20 30.4 22.4 C35 23.4 40 21.4 43.6 17.4 C46 27 42.6 41.6 27 41.6 C16 41.6 9.4 36 9.4 29 C9.4 24.6 13 22.6 15 21 A9.4 9.4 0 0 1 23 5 Z"/>
    <path d="M24 29 L29 33.4 L35 30.4"/>
    <circle class="dot" cx="21" cy="13.4" r="1.7"/>
    </g>
    </g>`,
  pen: { 1: [14, 7.4] },
  parts: { all: null, beak: "all", body: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [26, 41], amp: 9, cycles: 2, tone: "none", sfx: "quack" },
  ],
};
