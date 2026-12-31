// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "garbage-bag", label: "Garbage bag", group: "Street", story: "Take it out", color: "#7C8DB5", accent: "#FF8A3D",
  body: "plastic", size: 1,
  glass: { front: ["bag"], back: ["tie"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="tie">
    <path class="sh" d="M18 11 L14 4 H22 L24 7 L26 4 H34 L30 11 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M18 11 L14 4 H22 L24 7 L26 4 H34 L30 11 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="bag">
    <path class="sh" d="M18 12 H30 C36 17 42 25 42 33 C42 41 37 44.4 24 44.4 C11 44.4 6 41 6 33 C6 25 12 17 18 12 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M18 12 H30 C36 17 42 25 42 33 C42 41 37 44.4 24 44.4 C11 44.4 6 41 6 33 C6 25 12 17 18 12 Z" fill="#7C8DB5"/>
    <path d="M18 20 L14 28 M24 19 L24 27" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="tie">
    <path class="gap" d="M18 11 L14 4 H22 L24 7 L26 4 H34 L30 11 Z"/>
    <path d="M18 11 L14 4 H22 L24 7 L26 4 H34 L30 11 Z"/>
    </g>
    <g data-part="bag">
    <path class="gap" d="M18 12 H30 C36 17 42 25 42 33 C42 41 37 44.4 24 44.4 C11 44.4 6 41 6 33 C6 25 12 17 18 12 Z"/>
    <path d="M18 12 H30 C36 17 42 25 42 33 C42 41 37 44.4 24 44.4 C11 44.4 6 41 6 33 C6 25 12 17 18 12 Z"/>
    <path class="ko" d="M17.89 19.95 Q16.55 19.28 15.88 20.62 L13.22 25.93 Q12.55 27.28 13.89 27.95 L14.11 28.05 Q15.45 28.72 16.12 27.38 L18.78 22.07 Q19.45 20.72 18.11 20.05 Z"/>
    <path class="ko" d="M23.88 19 Q22.38 19 22.38 20.5 L22.38 25.5 Q22.38 27 23.88 27 L24.12 27 Q25.62 27 25.62 25.5 L25.62 20.5 Q25.62 19 24.12 19 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="tie">
    <path class="s ac" d="M18 11 L14 4 H22 L24 7 L26 4 H34 L30 11 Z"/>
    </g>
    <g data-part="bag">
    <path class="s" d="M18 12 H30 C36 17 42 25 42 33 C42 41 37 44.4 24 44.4 C11 44.4 6 41 6 33 C6 25 12 17 18 12 Z"/>
    <path d="M18 20 L14 28 M24 19 L24 27"/>
    </g>
    </g>`,
  pen: { 0: "M30.48 3.35 L27.92 7.5 L27.3 7.5 L20.7 7.5 L20.08 7.5 L17.52 3.35", 1: [18.8, 7.4] },
  parts: { all: null, tie: "all", bag: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.4, sfx: "rustle" },
  ],
};
