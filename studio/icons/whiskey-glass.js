// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "whiskey-glass", label: "Whiskey glass", group: "Drinks", story: "Ice clinks", color: "#FF8A3D", accent: "#BFE6FF",
  body: "glass", size: 0.5,
  glass: { front: ["glass"], back: ["ice"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="glass">
    <path class="sh" d="M6 6 H42 L39 40 A4.4 4.4 0 0 1 34.6 44 H13.4 A4.4 4.4 0 0 1 9 40 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M6 6 H42 L39 40 A4.4 4.4 0 0 1 34.6 44 H13.4 A4.4 4.4 0 0 1 9 40 Z" fill="#FF8A3D"/>
    <path d="M7 9 H41 L40.4 17 H7.6 Z" fill="#ffe5d4"/>
    </g>
    <g data-part="ice">
    <path class="sh" d="M15.23 21.63 L20.51 20.51 A2 2 -12 0 1 22.88 22.05 L24 27.33 A2 2 -12 0 1 22.46 29.7 L17.18 30.82 A2 2 -12 0 1 14.81 29.28 L13.68 24 A2 2 -12 0 1 15.23 21.63 Z" fill="#92afc9" transform="translate(0 1.6)"/>
    <path d="M15.23 21.63 L20.51 20.51 A2 2 -12 0 1 22.88 22.05 L24 27.33 A2 2 -12 0 1 22.46 29.7 L17.18 30.82 A2 2 -12 0 1 14.81 29.28 L13.68 24 A2 2 -12 0 1 15.23 21.63 Z" fill="#BFE6FF"/>
    <path class="sh" d="M28.04 24.49 L33.28 25.8 A2 2 14 0 1 34.74 28.22 L33.43 33.46 A2 2 14 0 1 31.01 34.92 L25.77 33.61 A2 2 14 0 1 24.31 31.19 L25.62 25.95 A2 2 14 0 1 28.04 24.49 Z" fill="#92afc9" transform="translate(0 1.6)"/>
    <path d="M28.04 24.49 L33.28 25.8 A2 2 14 0 1 34.74 28.22 L33.43 33.46 A2 2 14 0 1 31.01 34.92 L25.77 33.61 A2 2 14 0 1 24.31 31.19 L25.62 25.95 A2 2 14 0 1 28.04 24.49 Z" fill="#BFE6FF"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="glass">
    <path class="gap" d="M6 6 H42 L39 40 A4.4 4.4 0 0 1 34.6 44 H13.4 A4.4 4.4 0 0 1 9 40 Z"/>
    <path d="M6 6 H42 L39 40 A4.4 4.4 0 0 1 34.6 44 H13.4 A4.4 4.4 0 0 1 9 40 Z"/>
    <path class="ko" d="M7 9 H41 L40.4 17 H7.6 Z"/>
    </g>
    <g data-part="ice">
    <path class="gap" d="M15.23 21.63 L20.51 20.51 A2 2 -12 0 1 22.88 22.05 L24 27.33 A2 2 -12 0 1 22.46 29.7 L17.18 30.82 A2 2 -12 0 1 14.81 29.28 L13.68 24 A2 2 -12 0 1 15.23 21.63 Z"/>
    <path d="M15.23 21.63 L20.51 20.51 A2 2 -12 0 1 22.88 22.05 L24 27.33 A2 2 -12 0 1 22.46 29.7 L17.18 30.82 A2 2 -12 0 1 14.81 29.28 L13.68 24 A2 2 -12 0 1 15.23 21.63 Z"/>
    <path class="gap" d="M28.04 24.49 L33.28 25.8 A2 2 14 0 1 34.74 28.22 L33.43 33.46 A2 2 14 0 1 31.01 34.92 L25.77 33.61 A2 2 14 0 1 24.31 31.19 L25.62 25.95 A2 2 14 0 1 28.04 24.49 Z"/>
    <path d="M28.04 24.49 L33.28 25.8 A2 2 14 0 1 34.74 28.22 L33.43 33.46 A2 2 14 0 1 31.01 34.92 L25.77 33.61 A2 2 14 0 1 24.31 31.19 L25.62 25.95 A2 2 14 0 1 28.04 24.49 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="glass">
    <path class="s" d="M6 6 H42 L39 40 A4.4 4.4 0 0 1 34.6 44 H13.4 A4.4 4.4 0 0 1 9 40 Z"/>
    <path class="s lt" d="M7 9 H41 L40.4 17 H7.6 Z"/>
    </g>
    <g data-part="ice">
    <path class="s ac" d="M15.23 21.63 L20.51 20.51 A2 2 -12 0 1 22.88 22.05 L24 27.33 A2 2 -12 0 1 22.46 29.7 L17.18 30.82 A2 2 -12 0 1 14.81 29.28 L13.68 24 A2 2 -12 0 1 15.23 21.63 Z"/>
    <path class="s ac" d="M28.04 24.49 L33.28 25.8 A2 2 14 0 1 34.74 28.22 L33.43 33.46 A2 2 14 0 1 31.01 34.92 L25.77 33.61 A2 2 14 0 1 24.31 31.19 L25.62 25.95 A2 2 14 0 1 28.04 24.49 Z"/>
    </g>
    </g>`,
  pen: { 0: [53.6, 7.4] },
  parts: { all: null, glass: "all", ice: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], style: "rattle", amp: 6, cycles: 3, tone: "none", sfx: "ice" },
  ],
};
