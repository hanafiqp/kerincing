// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "scroll", label: "Scroll", group: "Tales & fantasy", story: "Rolls open", color: "#E3B566", accent: "#C08A3A",
  body: "paper", size: 0.1,
  glass: { front: ["page"], back: ["ends"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="ends">
    <path class="sh" d="M9.2 3.6 H38.8 A4.2 4.2 0 0 1 43 7.8 V8 A4.2 4.2 0 0 1 38.8 12.2 H9.2 A4.2 4.2 0 0 1 5 8 V7.8 A4.2 4.2 0 0 1 9.2 3.6 Z" fill="#926b37" transform="translate(0 1.6)"/>
    <path d="M9.2 3.6 H38.8 A4.2 4.2 0 0 1 43 7.8 V8 A4.2 4.2 0 0 1 38.8 12.2 H9.2 A4.2 4.2 0 0 1 5 8 V7.8 A4.2 4.2 0 0 1 9.2 3.6 Z" fill="#C08A3A"/>
    <path class="sh" d="M9.2 35.8 H38.8 A4.2 4.2 0 0 1 43 40 V40.2 A4.2 4.2 0 0 1 38.8 44.4 H9.2 A4.2 4.2 0 0 1 5 40.2 V40 A4.2 4.2 0 0 1 9.2 35.8 Z" fill="#926b37" transform="translate(0 1.6)"/>
    <path d="M9.2 35.8 H38.8 A4.2 4.2 0 0 1 43 40 V40.2 A4.2 4.2 0 0 1 38.8 44.4 H9.2 A4.2 4.2 0 0 1 5 40.2 V40 A4.2 4.2 0 0 1 9.2 35.8 Z" fill="#C08A3A"/>
    </g>
    <g data-part="page">
    <path class="sh" d="M10 9 H38 V39 H10 Z" fill="#ac8b58" transform="translate(0 1.6)"/>
    <path d="M10 9 H38 V39 H10 Z" fill="#E3B566"/>
    <path d="M16 18 L32 18 M16 24 L32 24 M16 30 L26 30" fill="none" stroke="#ac8b58" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="ends">
    <path class="gap" d="M9.2 3.6 H38.8 A4.2 4.2 0 0 1 43 7.8 V8 A4.2 4.2 0 0 1 38.8 12.2 H9.2 A4.2 4.2 0 0 1 5 8 V7.8 A4.2 4.2 0 0 1 9.2 3.6 Z"/>
    <path d="M9.2 3.6 H38.8 A4.2 4.2 0 0 1 43 7.8 V8 A4.2 4.2 0 0 1 38.8 12.2 H9.2 A4.2 4.2 0 0 1 5 8 V7.8 A4.2 4.2 0 0 1 9.2 3.6 Z"/>
    <path class="gap" d="M9.2 35.8 H38.8 A4.2 4.2 0 0 1 43 40 V40.2 A4.2 4.2 0 0 1 38.8 44.4 H9.2 A4.2 4.2 0 0 1 5 40.2 V40 A4.2 4.2 0 0 1 9.2 35.8 Z"/>
    <path d="M9.2 35.8 H38.8 A4.2 4.2 0 0 1 43 40 V40.2 A4.2 4.2 0 0 1 38.8 44.4 H9.2 A4.2 4.2 0 0 1 5 40.2 V40 A4.2 4.2 0 0 1 9.2 35.8 Z"/>
    </g>
    <g data-part="page">
    <path class="gap" d="M10 9 H38 V39 H10 Z"/>
    <path d="M10 9 H38 V39 H10 Z"/>
    <path class="ko" d="M16 18.1 Q16 19.4 17.3 19.4 L30.7 19.4 Q32 19.4 32 18.1 L32 17.9 Q32 16.6 30.7 16.6 L17.3 16.6 Q16 16.6 16 17.9 Z"/>
    <path class="ko" d="M16 24.1 Q16 25.4 17.3 25.4 L30.7 25.4 Q32 25.4 32 24.1 L32 23.9 Q32 22.6 30.7 22.6 L17.3 22.6 Q16 22.6 16 23.9 Z"/>
    <path class="ko" d="M16 30.1 Q16 31.4 17.3 31.4 L24.7 31.4 Q26 31.4 26 30.1 L26 29.9 Q26 28.6 24.7 28.6 L17.3 28.6 Q16 28.6 16 29.9 Z"/>
    </g>`,
  line: `
    <g data-part="ends">
    <path class="s ac" d="M9.2 3.6 H38.8 A4.2 4.2 0 0 1 43 7.8 V8 A4.2 4.2 0 0 1 38.8 12.2 H9.2 A4.2 4.2 0 0 1 5 8 V7.8 A4.2 4.2 0 0 1 9.2 3.6 Z"/>
    <path class="s ac" d="M9.2 35.8 H38.8 A4.2 4.2 0 0 1 43 40 V40.2 A4.2 4.2 0 0 1 38.8 44.4 H9.2 A4.2 4.2 0 0 1 5 40.2 V40 A4.2 4.2 0 0 1 9.2 35.8 Z"/>
    </g>
    <g data-part="page">
    <path class="s" d="M10 9 H38 V39 H10 Z"/>
    <path d="M16 18 L32 18 M16 24 L32 24 M16 30 L26 30"/>
    </g>`,
  pen: { 2: [38.6, 7.4] },
  parts: { ends: null, page: null },
  motion: [
    { verb: "slide", part: "page", by: [0, 2.4], hold: 50, sfx: "rustle" },
  ],
};
