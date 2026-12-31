// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "road-trip", label: "Road trip", group: "Trips", story: "Bends into the hills", color: "#2FC274", accent: "#FF8A3D",
  body: "metal", size: 2,
  glass: { front: ["land"], back: ["sun"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sun">
    <path class="sh" d="M27.4 12 A6.6 6.6 0 1 0 40.6 12 A6.6 6.6 0 1 0 27.4 12 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M27.4 12 A6.6 6.6 0 1 0 40.6 12 A6.6 6.6 0 1 0 27.4 12 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="land">
    <path class="sh" d="M3 24 C9 14 16 13 22 20 C27 11 38 10 45 22 V41 A3 3 0 0 1 42 44 H6 A3 3 0 0 1 3 41 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M3 24 C9 14 16 13 22 20 C27 11 38 10 45 22 V41 A3 3 0 0 1 42 44 H6 A3 3 0 0 1 3 41 Z" fill="#2FC274"/>
    <path d="M18 44 C12 36 27 33 23 22 H27 C35 31 25 35 34 44 Z" fill="#d1f2e0"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sun">
    <path class="gap" d="M27.4 12 A6.6 6.6 0 1 0 40.6 12 A6.6 6.6 0 1 0 27.4 12 Z"/>
    <path d="M27.4 12 A6.6 6.6 0 1 0 40.6 12 A6.6 6.6 0 1 0 27.4 12 Z"/>
    </g>
    <g data-part="land">
    <path class="gap" d="M3 24 C9 14 16 13 22 20 C27 11 38 10 45 22 V41 A3 3 0 0 1 42 44 H6 A3 3 0 0 1 3 41 Z"/>
    <path d="M3 24 C9 14 16 13 22 20 C27 11 38 10 45 22 V41 A3 3 0 0 1 42 44 H6 A3 3 0 0 1 3 41 Z"/>
    <path class="ko" d="M18 44 C12 36 27 33 23 22 H27 C35 31 25 35 34 44 Z"/>
    </g>`,
  line: `
    <g data-part="sun">
    <path class="s ac" d="M27.4 12 A6.6 6.6 0 1 0 40.6 12 A6.6 6.6 0 1 0 27.4 12 Z"/>
    </g>
    <g data-part="land">
    <path class="s" d="M3 24 C9 14 16 13 22 20 C27 11 38 10 45 22 V41 A3 3 0 0 1 42 44 H6 A3 3 0 0 1 3 41 Z"/>
    <path class="s lt" d="M18 44 C12 36 27 33 23 22 H27 C35 31 25 35 34 44 Z"/>
    </g>`,
  pen: { 1: [55.4, 7.4] },
  parts: { sun: null, land: null },
  motion: [
    { verb: "slide", part: "sun", by: [0, 2], hold: 50, sfx: "engine" },
    { verb: "press", part: "land", depth: 1.6, sfx: "none" },
  ],
};
