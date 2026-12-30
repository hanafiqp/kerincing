// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "raccoon", label: "Raccoon", group: "Wild animals", story: "Raids the bin", color: "#8391B2", accent: "#26315C",
  body: "creature", size: 1.2,
  glass: { front: ["head"], back: ["ears"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ears">
    <path class="sh" d="M8 6 A1.8 1.8 0 0 1 11 5 L20 12 L9.4 20 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M8 6 A1.8 1.8 0 0 1 11 5 L20 12 L9.4 20 Z" fill="#26315C"/>
    <path class="sh" d="M40 6 A1.8 1.8 0 0 0 37 5 L28 12 L38.6 20 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M40 6 A1.8 1.8 0 0 0 37 5 L28 12 L38.6 20 Z" fill="#26315C"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M24 9 C33 9 40 15 42 23 L45 28 L38.6 34.4 C35 40 29.6 43.6 24 43.6 C18.4 43.6 13 40 9.4 34.4 L3 28 L6 23 C8 15 15 9 24 9 Z" fill="#657190" transform="translate(0 1.6)"/>
    <path d="M24 9 C33 9 40 15 42 23 L45 28 L38.6 34.4 C35 40 29.6 43.6 24 43.6 C18.4 43.6 13 40 9.4 34.4 L3 28 L6 23 C8 15 15 9 24 9 Z" fill="#8391B2"/>
    <path d="M22 22 C22 28 17 31.4 9 31 C6 29 7 24 10 21.4 C14 18.6 20 18.6 22 22 Z" fill="#26315C"/>
    <path d="M26 22 C26 28 31 31.4 39 31 C42 29 41 24 38 21.4 C34 18.6 28 18.6 26 22 Z" fill="#26315C"/>
    <circle cx="24" cy="37.4" r="2.8" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ears">
    <path class="gap" d="M8 6 A1.8 1.8 0 0 1 11 5 L20 12 L9.4 20 Z"/>
    <path d="M8 6 A1.8 1.8 0 0 1 11 5 L20 12 L9.4 20 Z"/>
    <path class="gap" d="M40 6 A1.8 1.8 0 0 0 37 5 L28 12 L38.6 20 Z"/>
    <path d="M40 6 A1.8 1.8 0 0 0 37 5 L28 12 L38.6 20 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M24 9 C33 9 40 15 42 23 L45 28 L38.6 34.4 C35 40 29.6 43.6 24 43.6 C18.4 43.6 13 40 9.4 34.4 L3 28 L6 23 C8 15 15 9 24 9 Z"/>
    <path d="M24 9 C33 9 40 15 42 23 L45 28 L38.6 34.4 C35 40 29.6 43.6 24 43.6 C18.4 43.6 13 40 9.4 34.4 L3 28 L6 23 C8 15 15 9 24 9 Z"/>
    <path class="ko" d="M22 22 C22 28 17 31.4 9 31 C6 29 7 24 10 21.4 C14 18.6 20 18.6 22 22 Z"/>
    <path class="ko" d="M26 22 C26 28 31 31.4 39 31 C42 29 41 24 38 21.4 C34 18.6 28 18.6 26 22 Z"/>
    <circle class="ko" cx="24" cy="37.4" r="2.8"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ears">
    <path class="s ac" d="M8 6 A1.8 1.8 0 0 1 11 5 L20 12 L9.4 20 Z"/>
    <path class="s ac" d="M40 6 A1.8 1.8 0 0 0 37 5 L28 12 L38.6 20 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M24 9 C33 9 40 15 42 23 L45 28 L38.6 34.4 C35 40 29.6 43.6 24 43.6 C18.4 43.6 13 40 9.4 34.4 L3 28 L6 23 C8 15 15 9 24 9 Z"/>
    <path class="dot" d="M22 22 C22 28 17 31.4 9 31 C6 29 7 24 10 21.4 C14 18.6 20 18.6 22 22 Z"/>
    <path class="dot" d="M26 22 C26 28 31 31.4 39 31 C42 29 41 24 38 21.4 C34 18.6 28 18.6 26 22 Z"/>
    <circle class="dot" cx="24" cy="37.4" r="2.38"/>
    </g>
    </g>`,
  pen: { 2: [42.8, 7.4] },
  parts: { all: null, ears: "all", head: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 42], style: "rattle", amp: 8, cycles: 3, tone: "none", sfx: "rattle" },
  ],
};
