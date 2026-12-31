// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "edamame", label: "Edamame", group: "Fruit basket", story: "Pop them out", color: "#2FC274",
  body: "plant", size: 0.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="pod">
    <path class="sh" d="M5 38 C2 32 8 26 13 23 C18 15 25 14 29 10 C34 4 42 3 44 8 C46 14 41 18 37 21 C35 29 28 32 23 34 C18 42 8 44 5 38 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M5 38 C2 32 8 26 13 23 C18 15 25 14 29 10 C34 4 42 3 44 8 C46 14 41 18 37 21 C35 29 28 32 23 34 C18 42 8 44 5 38 Z" fill="#2FC274"/>
    <path d="M8.8 31 A4.6 4.6 0 1 0 18 31 A4.6 4.6 0 1 0 8.8 31 Z" fill="#d1f2e0"/>
    <path d="M19.8 23 A4.8 4.8 0 1 0 29.4 23 A4.8 4.8 0 1 0 19.8 23 Z" fill="#d1f2e0"/>
    <path d="M31.6 13.6 A4.4 4.4 0 1 0 40.4 13.6 A4.4 4.4 0 1 0 31.6 13.6 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="pod">
    <path class="gap" d="M5 38 C2 32 8 26 13 23 C18 15 25 14 29 10 C34 4 42 3 44 8 C46 14 41 18 37 21 C35 29 28 32 23 34 C18 42 8 44 5 38 Z"/>
    <path d="M5 38 C2 32 8 26 13 23 C18 15 25 14 29 10 C34 4 42 3 44 8 C46 14 41 18 37 21 C35 29 28 32 23 34 C18 42 8 44 5 38 Z"/>
    <path class="ko" d="M8.8 31 A4.6 4.6 0 1 0 18 31 A4.6 4.6 0 1 0 8.8 31 Z"/>
    <path class="ko" d="M19.8 23 A4.8 4.8 0 1 0 29.4 23 A4.8 4.8 0 1 0 19.8 23 Z"/>
    <path class="ko" d="M31.6 13.6 A4.4 4.4 0 1 0 40.4 13.6 A4.4 4.4 0 1 0 31.6 13.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="pod">
    <path class="s" d="M5 38 C2 32 8 26 13 23 C18 15 25 14 29 10 C34 4 42 3 44 8 C46 14 41 18 37 21 C35 29 28 32 23 34 C18 42 8 44 5 38 Z"/>
    <path class="s lt" d="M8.8 31 A4.6 4.6 0 1 0 18 31 A4.6 4.6 0 1 0 8.8 31 Z"/>
    <path class="s lt" d="M19.8 23 A4.8 4.8 0 1 0 29.4 23 A4.8 4.8 0 1 0 19.8 23 Z"/>
    <path class="s lt" d="M31.6 13.6 A4.4 4.4 0 1 0 40.4 13.6 A4.4 4.4 0 1 0 31.6 13.6 Z"/>
    </g>
    </g>`,
  pen: { 0: [47, 7.4] },
  parts: { all: null, pod: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.4, sfx: "pop" },
  ],
};
