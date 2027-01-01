// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "coin-flip", label: "Coin flip", group: "Money matters", story: "Heads I win", color: "#FFBE2E", accent: "#7C8DB5",
  body: "metal", size: 0.6,
  glass: { front: ["coin"], back: ["up"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="coin">
    <path class="sh" d="M10.6 17 A13.4 13.4 0 1 0 37.4 17 A13.4 13.4 0 1 0 10.6 17 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M10.6 17 A13.4 13.4 0 1 0 37.4 17 A13.4 13.4 0 1 0 10.6 17 Z" fill="#FFBE2E"/>
    <path d="M21 13 L24.6 11 L24.6 23 M20.6 23 L28.4 23" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="up">
    <path class="sh" d="M8 36 A2 2 0 0 1 12 36 L12 43 A2 2 0 0 1 8 43 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M8 36 A2 2 0 0 1 12 36 L12 43 A2 2 0 0 1 8 43 Z" fill="#7C8DB5"/>
    <path class="sh" d="M22 36 A2 2 0 0 1 26 36 L26 45 A2 2 0 0 1 22 45 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M22 36 A2 2 0 0 1 26 36 L26 45 A2 2 0 0 1 22 45 Z" fill="#7C8DB5"/>
    <path class="sh" d="M36 36 A2 2 0 0 1 40 36 L40 43 A2 2 0 0 1 36 43 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M36 36 A2 2 0 0 1 40 36 L40 43 A2 2 0 0 1 36 43 Z" fill="#7C8DB5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="coin">
    <path class="gap" d="M10.6 17 A13.4 13.4 0 1 0 37.4 17 A13.4 13.4 0 1 0 10.6 17 Z"/>
    <path d="M10.6 17 A13.4 13.4 0 1 0 37.4 17 A13.4 13.4 0 1 0 10.6 17 Z"/>
    <path class="ko" d="M21.65 14.17 Q21.89 14.6 22.33 14.36 L22.33 14.36 Q22.76 14.12 22.76 14.62 L22.76 21.3 Q22.76 23 24.46 23 L24.74 23 Q26.44 23 26.44 21.3 L26.44 8.68 Q26.44 7.88 25.74 8.27 L21.59 10.57 Q20.11 11.4 20.93 12.88 Z"/>
    <path class="ko" d="M20.6 23.14 Q20.6 24.84 22.3 24.84 L26.7 24.84 Q28.4 24.84 28.4 23.14 L28.4 22.86 Q28.4 21.16 26.7 21.16 L22.3 21.16 Q20.6 21.16 20.6 22.86 Z"/>
    </g>
    <g data-part="up">
    <path class="gap" d="M8 36 A2 2 0 0 1 12 36 L12 43 A2 2 0 0 1 8 43 Z"/>
    <path d="M8 36 A2 2 0 0 1 12 36 L12 43 A2 2 0 0 1 8 43 Z"/>
    <path class="gap" d="M22 36 A2 2 0 0 1 26 36 L26 45 A2 2 0 0 1 22 45 Z"/>
    <path d="M22 36 A2 2 0 0 1 26 36 L26 45 A2 2 0 0 1 22 45 Z"/>
    <path class="gap" d="M36 36 A2 2 0 0 1 40 36 L40 43 A2 2 0 0 1 36 43 Z"/>
    <path d="M36 36 A2 2 0 0 1 40 36 L40 43 A2 2 0 0 1 36 43 Z"/>
    </g>`,
  line: `
    <g data-part="coin">
    <path class="s" d="M10.6 17 A13.4 13.4 0 1 0 37.4 17 A13.4 13.4 0 1 0 10.6 17 Z"/>
    <path d="M21 13 L24.6 11 L24.6 23 M20.6 23 L28.4 23"/>
    </g>
    <g data-part="up">
    <path class="s ac" d="M8 36 A2 2 0 0 1 12 36 L12 43 A2 2 0 0 1 8 43 Z"/>
    <path class="s ac" d="M22 36 A2 2 0 0 1 26 36 L26 45 A2 2 0 0 1 22 45 Z"/>
    <path class="s ac" d="M36 36 A2 2 0 0 1 40 36 L40 43 A2 2 0 0 1 36 43 Z"/>
    </g>`,
  pen: { 0: [46.4, 6.2], 2: "M10 35.5 L10 43.5", 3: "M24 35.5 L24 45.5", 4: "M38 35.5 L38 43.5" },
  parts: { coin: null, up: null },
  motion: [
    { verb: "slide", part: "coin", by: [0, -5], hold: 50, sfx: "coin" },
  ],
};
