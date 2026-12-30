// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bear", label: "Bear", group: "Wild animals", story: "Growls softly", color: "#A56B43", accent: "#7E4C2C",
  body: "creature", size: 4,
  glass: { front: ["head"], back: ["ears"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ears">
    <path class="sh" d="M3 11 A7 7 0 1 0 17 11 A7 7 0 1 0 3 11 Z" fill="#613d2d" transform="translate(0 1.6)"/>
    <path d="M3 11 A7 7 0 1 0 17 11 A7 7 0 1 0 3 11 Z" fill="#7E4C2C"/>
    <path class="sh" d="M31 11 A7 7 0 1 0 45 11 A7 7 0 1 0 31 11 Z" fill="#613d2d" transform="translate(0 1.6)"/>
    <path d="M31 11 A7 7 0 1 0 45 11 A7 7 0 1 0 31 11 Z" fill="#7E4C2C"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M6.4 26.4 A17.6 17.6 0 1 0 41.6 26.4 A17.6 17.6 0 1 0 6.4 26.4 Z" fill="#7e543e" transform="translate(0 1.6)"/>
    <path d="M6.4 26.4 A17.6 17.6 0 1 0 41.6 26.4 A17.6 17.6 0 1 0 6.4 26.4 Z" fill="#A56B43"/>
    <path d="M24 25 C30 25 33 28.6 33 32.4 C33 37 29 39.6 24 39.6 C19 39.6 15 37 15 32.4 C15 28.6 18 25 24 25 Z" fill="#ebded6"/>
    <circle cx="16.4" cy="21" r="2.1" fill="#26315C"/>
    <circle cx="31.6" cy="21" r="2.1" fill="#26315C"/>
    <circle cx="24" cy="30" r="2.8" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ears">
    <path class="gap" d="M3 11 A7 7 0 1 0 17 11 A7 7 0 1 0 3 11 Z"/>
    <path d="M3 11 A7 7 0 1 0 17 11 A7 7 0 1 0 3 11 Z"/>
    <path class="gap" d="M31 11 A7 7 0 1 0 45 11 A7 7 0 1 0 31 11 Z"/>
    <path d="M31 11 A7 7 0 1 0 45 11 A7 7 0 1 0 31 11 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M6.4 26.4 A17.6 17.6 0 1 0 41.6 26.4 A17.6 17.6 0 1 0 6.4 26.4 Z"/>
    <path d="M6.4 26.4 A17.6 17.6 0 1 0 41.6 26.4 A17.6 17.6 0 1 0 6.4 26.4 Z"/>
    <path class="ko" d="M24 25 C30 25 33 28.6 33 32.4 C33 37 29 39.6 24 39.6 C19 39.6 15 37 15 32.4 C15 28.6 18 25 24 25 Z"/>
    <circle class="ko" cx="16.4" cy="21" r="2.1"/>
    <circle class="ko" cx="31.6" cy="21" r="2.1"/>
    <circle class="ko" cx="24" cy="30" r="2.8"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ears">
    <path class="s ac" d="M3 11 A7 7 0 1 0 17 11 A7 7 0 1 0 3 11 Z"/>
    <path class="s ac" d="M31 11 A7 7 0 1 0 45 11 A7 7 0 1 0 31 11 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M6.4 26.4 A17.6 17.6 0 1 0 41.6 26.4 A17.6 17.6 0 1 0 6.4 26.4 Z"/>
    <path class="s lt" d="M24 25 C30 25 33 28.6 33 32.4 C33 37 29 39.6 24 39.6 C19 39.6 15 37 15 32.4 C15 28.6 18 25 24 25 Z"/>
    <circle class="dot" cx="16.4" cy="21" r="1.78"/>
    <circle class="dot" cx="31.6" cy="21" r="1.78"/>
    <circle class="dot" cx="24" cy="30" r="2.38"/>
    </g>
    </g>`,
  pen: { 2: [50, 7.4] },
  parts: { all: null, ears: "all", head: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 42], amp: 8, cycles: 2, tone: "none", sfx: "growl" },
  ],
};
