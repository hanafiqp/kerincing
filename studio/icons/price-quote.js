// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "price-quote", label: "Price quote", group: "Business papers", story: "Our best price, just for you", color: "#16B8C4", accent: "#FFBE2E",
  body: "paper", size: 0.5,
  glass: { front: ["tag"], back: ["page"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z" fill="#16B8C4"/>
    <path d="M11 11.6 L27 11.6 M11 19.6 L22 19.6 M11 27.6 L17 27.6" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="tag">
    <path class="sh" d="M26 24 H35 A3 3 0 0 1 37.2 24.8 L45 32.8 A3 3 0 0 1 45 37 L37.4 44.4 A3 3 0 0 1 33.2 44.4 L24.8 36 A3 3 0 0 1 24 34 V26 A2 2 0 0 1 26 24 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M26 24 H35 A3 3 0 0 1 37.2 24.8 L45 32.8 A3 3 0 0 1 45 37 L37.4 44.4 A3 3 0 0 1 33.2 44.4 L24.8 36 A3 3 0 0 1 24 34 V26 A2 2 0 0 1 26 24 Z" fill="#FFBE2E"/>
    <circle cx="29.6" cy="29.6" r="2.2" fill="#fff"/>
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
    <g data-part="tag">
    <path class="gap" d="M26 24 H35 A3 3 0 0 1 37.2 24.8 L45 32.8 A3 3 0 0 1 45 37 L37.4 44.4 A3 3 0 0 1 33.2 44.4 L24.8 36 A3 3 0 0 1 24 34 V26 A2 2 0 0 1 26 24 Z"/>
    <path d="M26 24 H35 A3 3 0 0 1 37.2 24.8 L45 32.8 A3 3 0 0 1 45 37 L37.4 44.4 A3 3 0 0 1 33.2 44.4 L24.8 36 A3 3 0 0 1 24 34 V26 A2 2 0 0 1 26 24 Z"/>
    <circle class="ko" cx="29.6" cy="29.6" r="2.2"/>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z"/>
    <path d="M11 11.6 L27 11.6 M11 19.6 L22 19.6 M11 27.6 L17 27.6"/>
    </g>
    <g data-part="tag">
    <path class="s ac" d="M26 24 H35 A3 3 0 0 1 37.2 24.8 L45 32.8 A3 3 0 0 1 45 37 L37.4 44.4 A3 3 0 0 1 33.2 44.4 L24.8 36 A3 3 0 0 1 24 34 V26 A2 2 0 0 1 26 24 Z"/>
    <circle class="dot" cx="29.6" cy="29.6" r="1.87"/>
    </g>`,
  pen: { 0: [29.6, 7.4] },
  parts: { page: null, tag: null },
  motion: [
    { verb: "press", part: "page", depth: 1.2, sfx: "none" },
    { verb: "pop", part: "tag", scale: 1.14, sfx: "ping", delay: 130 },
  ],
};
