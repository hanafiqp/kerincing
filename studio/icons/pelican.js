// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pelican", label: "Pelican", group: "More animals", story: "Scoops it all up", color: "#A3B1CC", accent: "#FF8A3D",
  body: "creature", size: 0.8,
  glass: { front: ["body"], back: ["beak"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="beak">
    <path class="sh" d="M23 14 L45 18 C43 28 34 31 25 26 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M23 14 L45 18 C43 28 34 31 25 26 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M19 5 C26 5 29 10 28 16 C27 21 24 23 27 28 C30 35 26 43 17 43 C9 43 3 37 4 30 C5 25 13 25 14 20 C14 16 11 14 12 10 C13 7 15 5 19 5 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M19 5 C26 5 29 10 28 16 C27 21 24 23 27 28 C30 35 26 43 17 43 C9 43 3 37 4 30 C5 25 13 25 14 20 C14 16 11 14 12 10 C13 7 15 5 19 5 Z" fill="#A3B1CC"/>
    <circle cx="20" cy="11.4" r="1.9" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="beak">
    <path class="gap" d="M23 14 L45 18 C43 28 34 31 25 26 Z"/>
    <path d="M23 14 L45 18 C43 28 34 31 25 26 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M19 5 C26 5 29 10 28 16 C27 21 24 23 27 28 C30 35 26 43 17 43 C9 43 3 37 4 30 C5 25 13 25 14 20 C14 16 11 14 12 10 C13 7 15 5 19 5 Z"/>
    <path d="M19 5 C26 5 29 10 28 16 C27 21 24 23 27 28 C30 35 26 43 17 43 C9 43 3 37 4 30 C5 25 13 25 14 20 C14 16 11 14 12 10 C13 7 15 5 19 5 Z"/>
    <circle class="ko" cx="20" cy="11.4" r="1.9"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="beak">
    <path class="s ac" d="M23 14 L45 18 C43 28 34 31 25 26 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M19 5 C26 5 29 10 28 16 C27 21 24 23 27 28 C30 35 26 43 17 43 C9 43 3 37 4 30 C5 25 13 25 14 20 C14 16 11 14 12 10 C13 7 15 5 19 5 Z"/>
    <circle class="dot" cx="20" cy="11.4" r="1.61"/>
    </g>
    </g>`,
  pen: { 0: "M43.05 17.23 L35.58 21.55 Q34.92 21.93 34.16 22.03 Q33.4 22.13 32.65 21.97 L23.04 19.85", 1: [8, 7.3] },
  parts: { all: null, beak: "all", body: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [18, 40], amp: -9, cycles: 1, tone: "none", sfx: "water" },
  ],
};
