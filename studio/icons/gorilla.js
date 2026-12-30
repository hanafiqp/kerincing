// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "gorilla", label: "Gorilla", group: "Wild animals", story: "Beats its chest", color: "#5D6B8F", accent: "#3F4C70",
  body: "creature", size: 4.6,
  glass: { front: ["head"], back: ["ears"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ears">
    <path class="sh" d="M1 24 A4.6 4.6 0 1 0 10.2 24 A4.6 4.6 0 1 0 1 24 Z" fill="#333d5f" transform="translate(0 1.6)"/>
    <path d="M1 24 A4.6 4.6 0 1 0 10.2 24 A4.6 4.6 0 1 0 1 24 Z" fill="#3F4C70"/>
    <path class="sh" d="M37.8 24 A4.6 4.6 0 1 0 47 24 A4.6 4.6 0 1 0 37.8 24 Z" fill="#333d5f" transform="translate(0 1.6)"/>
    <path d="M37.8 24 A4.6 4.6 0 1 0 47 24 A4.6 4.6 0 1 0 37.8 24 Z" fill="#3F4C70"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M24 3.6 C32 3.6 36 9 37.6 16 C41 19 42 24 40.6 29.6 C39 38.6 32.6 44.4 24 44.4 C15.4 44.4 9 38.6 7.4 29.6 C6 24 7 19 10.4 16 C12 9 16 3.6 24 3.6 Z" fill="#495476" transform="translate(0 1.6)"/>
    <path d="M24 3.6 C32 3.6 36 9 37.6 16 C41 19 42 24 40.6 29.6 C39 38.6 32.6 44.4 24 44.4 C15.4 44.4 9 38.6 7.4 29.6 C6 24 7 19 10.4 16 C12 9 16 3.6 24 3.6 Z" fill="#5D6B8F"/>
    <path d="M14 19.6 A3 3 0 0 1 17 16.8 H31 A3 3 0 0 1 34 19.6 V24 C37 27 37 33 34.6 36 C32 39.6 28 41 24 41 C20 41 16 39.6 13.4 36 C11 33 11 27 14 24 Z" fill="#dbdee6"/>
    <path d="M18 35 L30 35" fill="none" stroke="#26315C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="19" cy="22.4" r="2" fill="#26315C"/>
    <circle cx="29" cy="22.4" r="2" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ears">
    <path class="gap" d="M1 24 A4.6 4.6 0 1 0 10.2 24 A4.6 4.6 0 1 0 1 24 Z"/>
    <path d="M1 24 A4.6 4.6 0 1 0 10.2 24 A4.6 4.6 0 1 0 1 24 Z"/>
    <path class="gap" d="M37.8 24 A4.6 4.6 0 1 0 47 24 A4.6 4.6 0 1 0 37.8 24 Z"/>
    <path d="M37.8 24 A4.6 4.6 0 1 0 47 24 A4.6 4.6 0 1 0 37.8 24 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M24 3.6 C32 3.6 36 9 37.6 16 C41 19 42 24 40.6 29.6 C39 38.6 32.6 44.4 24 44.4 C15.4 44.4 9 38.6 7.4 29.6 C6 24 7 19 10.4 16 C12 9 16 3.6 24 3.6 Z"/>
    <path d="M24 3.6 C32 3.6 36 9 37.6 16 C41 19 42 24 40.6 29.6 C39 38.6 32.6 44.4 24 44.4 C15.4 44.4 9 38.6 7.4 29.6 C6 24 7 19 10.4 16 C12 9 16 3.6 24 3.6 Z"/>
    <path class="ko" d="M14 19.6 A3 3 0 0 1 17 16.8 H31 A3 3 0 0 1 34 19.6 V24 C37 27 37 33 34.6 36 C32 39.6 28 41 24 41 C20 41 16 39.6 13.4 36 C11 33 11 27 14 24 Z"/>
    <path class="ko" d="M18 35.1 Q18 36.4 19.3 36.4 L28.7 36.4 Q30 36.4 30 35.1 L30 34.9 Q30 33.6 28.7 33.6 L19.3 33.6 Q18 33.6 18 34.9 Z"/>
    <circle class="ko" cx="19" cy="22.4" r="2"/>
    <circle class="ko" cx="29" cy="22.4" r="2"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ears">
    <path class="s ac" d="M1 24 A4.6 4.6 0 1 0 10.2 24 A4.6 4.6 0 1 0 1 24 Z"/>
    <path class="s ac" d="M37.8 24 A4.6 4.6 0 1 0 47 24 A4.6 4.6 0 1 0 37.8 24 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M24 3.6 C32 3.6 36 9 37.6 16 C41 19 42 24 40.6 29.6 C39 38.6 32.6 44.4 24 44.4 C15.4 44.4 9 38.6 7.4 29.6 C6 24 7 19 10.4 16 C12 9 16 3.6 24 3.6 Z"/>
    <path class="s lt" d="M14 19.6 A3 3 0 0 1 17 16.8 H31 A3 3 0 0 1 34 19.6 V24 C37 27 37 33 34.6 36 C32 39.6 28 41 24 41 C20 41 16 39.6 13.4 36 C11 33 11 27 14 24 Z"/>
    <path d="M18 35 L30 35"/>
    <circle class="dot" cx="19" cy="22.4" r="1.7"/>
    <circle class="dot" cx="29" cy="22.4" r="1.7"/>
    </g>
    </g>`,
  pen: { 2: [8, 7.4] },
  parts: { all: null, ears: "all", head: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.4, sfx: "boot" },
  ],
};
