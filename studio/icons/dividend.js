// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "dividend", label: "Dividend", group: "Money matters", story: "A slice for every holder", color: "#FFBE2E", accent: "#2FC274",
  body: "metal", size: 0.6,
  glass: { front: ["coin"], back: ["slice"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="coin">
    <path class="sh" d="M22 6 A19 19 0 1 0 41.4 27 L22 25.4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M22 6 A19 19 0 1 0 41.4 27 L22 25.4 Z" fill="#FFBE2E"/>
    <path d="M11 24 L13.6 33 L21 36.4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="slice">
    <path class="sh" d="M26.4 3 A18.4 18.4 0 0 1 45 21.6 L26.4 21 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M26.4 3 A18.4 18.4 0 0 1 45 21.6 L26.4 21 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="coin">
    <path class="gap" d="M22 6 A19 19 0 1 0 41.4 27 L22 25.4 Z"/>
    <path d="M22 6 A19 19 0 1 0 41.4 27 L22 25.4 Z"/>
    <path class="ko" d="M10.88 24.03 Q9.44 24.45 9.86 25.89 L12.03 33.39 Q12.25 34.16 12.98 34.5 L18.96 37.25 Q20.32 37.87 20.95 36.51 L21.05 36.29 Q21.68 34.93 20.31 34.3 L15.68 32.17 Q14.95 31.84 14.73 31.07 L12.97 24.99 Q12.56 23.55 11.12 23.97 Z"/>
    </g>
    <g data-part="slice">
    <path class="gap" d="M26.4 3 A18.4 18.4 0 0 1 45 21.6 L26.4 21 Z"/>
    <path d="M26.4 3 A18.4 18.4 0 0 1 45 21.6 L26.4 21 Z"/>
    </g>`,
  line: `
    <g data-part="coin">
    <path class="s" d="M22 6 A19 19 0 1 0 41.4 27 L22 25.4 Z"/>
    <path d="M11 24 L13.6 33 L21 36.4"/>
    </g>
    <g data-part="slice">
    <path class="s ac" d="M26.4 3 A18.4 18.4 0 0 1 45 21.6 L26.4 21 Z"/>
    </g>`,
  pen: { 0: [89, 7.4] },
  parts: { coin: null, slice: null },
  motion: [
    { verb: "slide", part: "slice", by: [2.4, -2.4], hold: 50, sfx: "split" },
  ],
};
