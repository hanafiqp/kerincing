// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "budget-jar", label: "Budget jar", group: "Trips", story: "Saving for the next trip", color: "#2FC274", accent: "#FFBE2E",
  body: "glass", size: 0.8,
  glass: { front: ["jar"], back: ["coin"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="coin">
    <path class="sh" d="M17 9 A7 7 0 1 0 31 9 A7 7 0 1 0 17 9 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M17 9 A7 7 0 1 0 31 9 A7 7 0 1 0 17 9 Z" fill="#FFBE2E"/>
    <path d="M24 6.4 L24 11.6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="jar">
    <path class="sh" d="M11 17 H37 V20 C41 22 42 25 42 28 V39 A5.6 5.6 0 0 1 36.4 44.6 H11.6 A5.6 5.6 0 0 1 6 39 V28 C6 25 7 22 11 20 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M11 17 H37 V20 C41 22 42 25 42 28 V39 A5.6 5.6 0 0 1 36.4 44.6 H11.6 A5.6 5.6 0 0 1 6 39 V28 C6 25 7 22 11 20 Z" fill="#2FC274"/>
    <path d="M10 31 H38 V38.6 A2.6 2.6 0 0 1 35.4 41.2 H12.6 A2.6 2.6 0 0 1 10 38.6 Z" fill="#d1f2e0"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="coin">
    <path class="gap" d="M17 9 A7 7 0 1 0 31 9 A7 7 0 1 0 17 9 Z"/>
    <path d="M17 9 A7 7 0 1 0 31 9 A7 7 0 1 0 17 9 Z"/>
    <path class="ko" d="M23.9 6.4 Q22.6 6.4 22.6 7.7 L22.6 10.3 Q22.6 11.6 23.9 11.6 L24.1 11.6 Q25.4 11.6 25.4 10.3 L25.4 7.7 Q25.4 6.4 24.1 6.4 Z"/>
    </g>
    <g data-part="jar">
    <path class="gap" d="M11 17 H37 V20 C41 22 42 25 42 28 V39 A5.6 5.6 0 0 1 36.4 44.6 H11.6 A5.6 5.6 0 0 1 6 39 V28 C6 25 7 22 11 20 Z"/>
    <path d="M11 17 H37 V20 C41 22 42 25 42 28 V39 A5.6 5.6 0 0 1 36.4 44.6 H11.6 A5.6 5.6 0 0 1 6 39 V28 C6 25 7 22 11 20 Z"/>
    <path class="ko" d="M10 31 H38 V38.6 A2.6 2.6 0 0 1 35.4 41.2 H12.6 A2.6 2.6 0 0 1 10 38.6 Z"/>
    </g>`,
  line: `
    <g data-part="coin">
    <path class="s ac" d="M17 9 A7 7 0 1 0 31 9 A7 7 0 1 0 17 9 Z"/>
    <path d="M24 6.4 L24 11.6"/>
    </g>
    <g data-part="jar">
    <path class="s" d="M11 17 H37 V20 C41 22 42 25 42 28 V39 A5.6 5.6 0 0 1 36.4 44.6 H11.6 A5.6 5.6 0 0 1 6 39 V28 C6 25 7 22 11 20 Z"/>
    <path class="s lt" d="M10 31 H38 V38.6 A2.6 2.6 0 0 1 35.4 41.2 H12.6 A2.6 2.6 0 0 1 10 38.6 Z"/>
    </g>`,
  pen: { 2: [30.8, 7.4] },
  parts: { coin: null, jar: null },
  motion: [
    { verb: "slide", part: "coin", by: [0, 5], hold: 40, sfx: "coin" },
    { verb: "press", part: "jar", depth: 1.6, sfx: "none", delay: 160 },
  ],
};
