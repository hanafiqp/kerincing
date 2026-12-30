// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hamster", label: "Hamster", group: "Wild animals", story: "Stuffs its cheeks", color: "#F0A95A", accent: "#D97F3A",
  body: "creature", size: 0.2,
  glass: { front: ["head"], back: ["ears"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ears">
    <path class="sh" d="M6.4 9.4 A5.6 5.6 0 1 0 17.6 9.4 A5.6 5.6 0 1 0 6.4 9.4 Z" fill="#a56337" transform="translate(0 1.6)"/>
    <path d="M6.4 9.4 A5.6 5.6 0 1 0 17.6 9.4 A5.6 5.6 0 1 0 6.4 9.4 Z" fill="#D97F3A"/>
    <path class="sh" d="M30.4 9.4 A5.6 5.6 0 1 0 41.6 9.4 A5.6 5.6 0 1 0 30.4 9.4 Z" fill="#a56337" transform="translate(0 1.6)"/>
    <path d="M30.4 9.4 A5.6 5.6 0 1 0 41.6 9.4 A5.6 5.6 0 1 0 30.4 9.4 Z" fill="#D97F3A"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M24 8 C32 8 36.6 13 38 19 C42.6 21 44.6 26 44.4 31 C44 39 36 43.4 24 43.4 C12 43.4 4 39 3.6 31 C3.4 26 5.4 21 10 19 C11.4 13 16 8 24 8 Z" fill="#b6824f" transform="translate(0 1.6)"/>
    <path d="M24 8 C32 8 36.6 13 38 19 C42.6 21 44.6 26 44.4 31 C44 39 36 43.4 24 43.4 C12 43.4 4 39 3.6 31 C3.4 26 5.4 21 10 19 C11.4 13 16 8 24 8 Z" fill="#F0A95A"/>
    <path d="M14 27 C19 24.6 22 27 24 30 C26 27 29 24.6 34 27 C38 29.4 37 38 24 38 C11 38 10 29.4 14 27 Z" fill="#fcecdb"/>
    <circle cx="17" cy="21" r="2.2" fill="#26315C"/>
    <circle cx="31" cy="21" r="2.2" fill="#26315C"/>
    <circle cx="24" cy="27.4" r="2.2" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ears">
    <path class="gap" d="M6.4 9.4 A5.6 5.6 0 1 0 17.6 9.4 A5.6 5.6 0 1 0 6.4 9.4 Z"/>
    <path d="M6.4 9.4 A5.6 5.6 0 1 0 17.6 9.4 A5.6 5.6 0 1 0 6.4 9.4 Z"/>
    <path class="gap" d="M30.4 9.4 A5.6 5.6 0 1 0 41.6 9.4 A5.6 5.6 0 1 0 30.4 9.4 Z"/>
    <path d="M30.4 9.4 A5.6 5.6 0 1 0 41.6 9.4 A5.6 5.6 0 1 0 30.4 9.4 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M24 8 C32 8 36.6 13 38 19 C42.6 21 44.6 26 44.4 31 C44 39 36 43.4 24 43.4 C12 43.4 4 39 3.6 31 C3.4 26 5.4 21 10 19 C11.4 13 16 8 24 8 Z"/>
    <path d="M24 8 C32 8 36.6 13 38 19 C42.6 21 44.6 26 44.4 31 C44 39 36 43.4 24 43.4 C12 43.4 4 39 3.6 31 C3.4 26 5.4 21 10 19 C11.4 13 16 8 24 8 Z"/>
    <path class="ko" d="M14 27 C19 24.6 22 27 24 30 C26 27 29 24.6 34 27 C38 29.4 37 38 24 38 C11 38 10 29.4 14 27 Z"/>
    <circle class="ko" cx="17" cy="21" r="2.2"/>
    <circle class="ko" cx="31" cy="21" r="2.2"/>
    <circle class="ko" cx="24" cy="27.4" r="2.2"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ears">
    <path class="s ac" d="M6.4 9.4 A5.6 5.6 0 1 0 17.6 9.4 A5.6 5.6 0 1 0 6.4 9.4 Z"/>
    <path class="s ac" d="M30.4 9.4 A5.6 5.6 0 1 0 41.6 9.4 A5.6 5.6 0 1 0 30.4 9.4 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M24 8 C32 8 36.6 13 38 19 C42.6 21 44.6 26 44.4 31 C44 39 36 43.4 24 43.4 C12 43.4 4 39 3.6 31 C3.4 26 5.4 21 10 19 C11.4 13 16 8 24 8 Z"/>
    <path class="s lt" d="M14 27 C19 24.6 22 27 24 30 C26 27 29 24.6 34 27 C38 29.4 37 38 24 38 C11 38 10 29.4 14 27 Z"/>
    <circle class="dot" cx="17" cy="21" r="1.87"/>
    <circle class="dot" cx="31" cy="21" r="1.87"/>
    <circle class="dot" cx="24" cy="27.4" r="1.87"/>
    </g>
    </g>`,
  pen: { 2: [23.6, 7.4] },
  parts: { all: null, ears: "all", head: "all" },
  motion: [
    { verb: "pop", part: "all", scale: 1.08, sfx: "crunch", beats: 3, gap: 110 },
  ],
};
