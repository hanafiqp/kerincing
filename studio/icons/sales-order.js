// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sales-order", label: "Sales order", group: "Business papers", story: "Sold! Off it goes", color: "#2FC274", accent: "#FFBE2E",
  body: "paper", size: 0.5,
  glass: { front: ["coin"], back: ["page"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z" fill="#2FC274"/>
    <path d="M11 11.6 L27 11.6 M11 19.6 L22 19.6 M11 27.6 L17 27.6" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="coin">
    <path class="sh" d="M24.6 34 A10.4 10.4 0 1 0 45.4 34 A10.4 10.4 0 1 0 24.6 34 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M24.6 34 A10.4 10.4 0 1 0 45.4 34 A10.4 10.4 0 1 0 24.6 34 Z" fill="#FFBE2E"/>
    <path d="M38.4 30.4 L33 29.6 L32 33 L38 35 L37 38.6 L31.6 37.6 M35 27.8 L35 40.2" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path class="gap" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z"/>
    <path d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z"/>
    <path class="ko" d="M11 11.74 Q11 13.44 12.7 13.44 L25.3 13.44 Q27 13.44 27 11.74 L27 11.46 Q27 9.76 25.3 9.76 L12.7 9.76 Q11 9.76 11 11.46 Z"/>
    <path class="ko" d="M11 19.74 Q11 21.44 12.7 21.44 L20.3 21.44 Q22 21.44 22 19.74 L22 19.46 Q22 17.76 20.3 17.76 L12.7 17.76 Q11 17.76 11 19.46 Z"/>
    <path class="ko" d="M11 27.74 Q11 29.44 12.7 29.44 L15.3 29.44 Q17 29.44 17 27.74 L17 27.46 Q17 25.76 15.3 25.76 L12.7 25.76 Q11 25.76 11 27.46 Z"/>
    </g>
    <g data-part="coin">
    <path class="gap" d="M24.6 34 A10.4 10.4 0 1 0 45.4 34 A10.4 10.4 0 1 0 24.6 34 Z"/>
    <path d="M24.6 34 A10.4 10.4 0 1 0 45.4 34 A10.4 10.4 0 1 0 24.6 34 Z"/>
    <path class="ko" d="M38.41 30.31 Q38.59 29.12 37.4 28.94 L32.87 28.27 Q32.07 28.15 31.85 28.92 L30.63 33.07 Q30.4 33.83 31.16 34.09 L35.8 35.63 Q36.42 35.84 36.25 36.47 L36.25 36.47 Q36.07 37.11 35.42 36.99 L33.02 36.54 Q31.84 36.33 31.62 37.51 L31.58 37.69 Q31.36 38.87 32.54 39.09 L37.14 39.94 Q37.93 40.09 38.15 39.32 L39.36 34.93 Q39.58 34.16 38.82 33.91 L34.15 32.35 Q33.6 32.17 33.76 31.61 L33.76 31.61 Q33.93 31.05 34.5 31.13 L37.02 31.51 Q38.21 31.68 38.39 30.49 Z"/>
    <path class="ko" d="M34.9 27.8 Q33.7 27.8 33.7 29 L33.7 39 Q33.7 40.2 34.9 40.2 L35.1 40.2 Q36.3 40.2 36.3 39 L36.3 29 Q36.3 27.8 35.1 27.8 Z"/>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z"/>
    <path d="M11 11.6 L27 11.6 M11 19.6 L22 19.6 M11 27.6 L17 27.6"/>
    </g>
    <g data-part="coin">
    <path class="s ac" d="M24.6 34 A10.4 10.4 0 1 0 45.4 34 A10.4 10.4 0 1 0 24.6 34 Z"/>
    <path d="M38.4 30.4 L33 29.6 L32 33 L38 35 L37 38.6 L31.6 37.6 M35 27.8 L35 40.2"/>
    </g>`,
  pen: { 0: [29.6, 7.4] },
  parts: { page: null, coin: null },
  motion: [
    { verb: "press", part: "page", depth: 1.2, sfx: "none" },
    { verb: "pop", part: "coin", scale: 1.14, sfx: "coin", delay: 130 },
  ],
};
