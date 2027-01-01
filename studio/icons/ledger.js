// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ledger", label: "Ledger", group: "Business papers", story: "Every coin has its line", color: "#A9683A", accent: "#FFE3B0",
  body: "paper", size: 0.5,
  glass: { front: ["page"], back: ["book"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="book">
    <path class="sh" d="M9 3 H39 A5 5 0 0 1 44 8 V40 A5 5 0 0 1 39 45 H9 A5 5 0 0 1 4 40 V8 A5 5 0 0 1 9 3 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M9 3 H39 A5 5 0 0 1 44 8 V40 A5 5 0 0 1 39 45 H9 A5 5 0 0 1 4 40 V8 A5 5 0 0 1 9 3 Z" fill="#A9683A"/>
    </g>
    <g data-part="page">
    <path class="sh" d="M14.6 8 H36.4 A2.6 2.6 0 0 1 39 10.6 V37.4 A2.6 2.6 0 0 1 36.4 40 H14.6 A2.6 2.6 0 0 1 12 37.4 V10.6 A2.6 2.6 0 0 1 14.6 8 Z" fill="#c1ad8f" transform="translate(0 1.6)"/>
    <path d="M14.6 8 H36.4 A2.6 2.6 0 0 1 39 10.6 V37.4 A2.6 2.6 0 0 1 36.4 40 H14.6 A2.6 2.6 0 0 1 12 37.4 V10.6 A2.6 2.6 0 0 1 14.6 8 Z" fill="#FFE3B0"/>
    <path d="M26 9.4 L26 38.6 M16 16 L22 16 M30 16 L35 16 M16 24 L22 24 M30 24 L35 24 M16 32 L22 32 M30 32 L35 32" fill="none" stroke="#A9683A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="book">
    <path class="gap" d="M9 3 H39 A5 5 0 0 1 44 8 V40 A5 5 0 0 1 39 45 H9 A5 5 0 0 1 4 40 V8 A5 5 0 0 1 9 3 Z"/>
    <path d="M9 3 H39 A5 5 0 0 1 44 8 V40 A5 5 0 0 1 39 45 H9 A5 5 0 0 1 4 40 V8 A5 5 0 0 1 9 3 Z"/>
    </g>
    <g data-part="page">
    <path class="gap" d="M14.6 8 H36.4 A2.6 2.6 0 0 1 39 10.6 V37.4 A2.6 2.6 0 0 1 36.4 40 H14.6 A2.6 2.6 0 0 1 12 37.4 V10.6 A2.6 2.6 0 0 1 14.6 8 Z"/>
    <path d="M14.6 8 H36.4 A2.6 2.6 0 0 1 39 10.6 V37.4 A2.6 2.6 0 0 1 36.4 40 H14.6 A2.6 2.6 0 0 1 12 37.4 V10.6 A2.6 2.6 0 0 1 14.6 8 Z"/>
    <path class="ko" d="M25.9 9.4 Q24.6 9.4 24.6 10.7 L24.6 37.3 Q24.6 38.6 25.9 38.6 L26.1 38.6 Q27.4 38.6 27.4 37.3 L27.4 10.7 Q27.4 9.4 26.1 9.4 Z"/>
    <path class="ko" d="M16 16.1 Q16 17.4 17.3 17.4 L20.7 17.4 Q22 17.4 22 16.1 L22 15.9 Q22 14.6 20.7 14.6 L17.3 14.6 Q16 14.6 16 15.9 Z"/>
    <path class="ko" d="M30 16.1 Q30 17.4 31.3 17.4 L33.7 17.4 Q35 17.4 35 16.1 L35 15.9 Q35 14.6 33.7 14.6 L31.3 14.6 Q30 14.6 30 15.9 Z"/>
    <path class="ko" d="M16 24.1 Q16 25.4 17.3 25.4 L20.7 25.4 Q22 25.4 22 24.1 L22 23.9 Q22 22.6 20.7 22.6 L17.3 22.6 Q16 22.6 16 23.9 Z"/>
    <path class="ko" d="M30 24.1 Q30 25.4 31.3 25.4 L33.7 25.4 Q35 25.4 35 24.1 L35 23.9 Q35 22.6 33.7 22.6 L31.3 22.6 Q30 22.6 30 23.9 Z"/>
    <path class="ko" d="M16 32.1 Q16 33.4 17.3 33.4 L20.7 33.4 Q22 33.4 22 32.1 L22 31.9 Q22 30.6 20.7 30.6 L17.3 30.6 Q16 30.6 16 31.9 Z"/>
    <path class="ko" d="M30 32.1 Q30 33.4 31.3 33.4 L33.7 33.4 Q35 33.4 35 32.1 L35 31.9 Q35 30.6 33.7 30.6 L31.3 30.6 Q30 30.6 30 31.9 Z"/>
    </g>`,
  line: `
    <g data-part="book">
    <path class="s" d="M9 3 H39 A5 5 0 0 1 44 8 V40 A5 5 0 0 1 39 45 H9 A5 5 0 0 1 4 40 V8 A5 5 0 0 1 9 3 Z"/>
    </g>
    <g data-part="page">
    <path class="s ac" d="M14.6 8 H36.4 A2.6 2.6 0 0 1 39 10.6 V37.4 A2.6 2.6 0 0 1 36.4 40 H14.6 A2.6 2.6 0 0 1 12 37.4 V10.6 A2.6 2.6 0 0 1 14.6 8 Z"/>
    <path d="M26 9.4 L26 38.6 M16 16 L22 16 M30 16 L35 16 M16 24 L22 24 M30 24 L35 24 M16 32 L22 32 M30 32 L35 32"/>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { book: null, page: null },
  motion: [
    { verb: "press", part: "page", depth: 1.6, sfx: "write" },
  ],
};
