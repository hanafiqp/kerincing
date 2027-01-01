// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "terms-document", label: "Terms document", group: "Business papers", story: "Scroll, scroll, agree", color: "#7C8DB5", accent: "#2FC274",
  body: "paper", size: 0.5,
  glass: { front: ["tick"], back: ["page"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z" fill="#7C8DB5"/>
    <path d="M11 11.6 L27 11.6 M11 19.6 L22 19.6 M11 27.6 L17 27.6" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="tick">
    <path class="sh" d="M28.6 23 H39.4 A5.6 5.6 0 0 1 45 28.6 V39.4 A5.6 5.6 0 0 1 39.4 45 H28.6 A5.6 5.6 0 0 1 23 39.4 V28.6 A5.6 5.6 0 0 1 28.6 23 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M28.6 23 H39.4 A5.6 5.6 0 0 1 45 28.6 V39.4 A5.6 5.6 0 0 1 39.4 45 H28.6 A5.6 5.6 0 0 1 23 39.4 V28.6 A5.6 5.6 0 0 1 28.6 23 Z" fill="#2FC274"/>
    <path d="M28.98 34.23 L32.63 37.88 L39.24 30.12" fill="none" stroke="#fff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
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
    <g data-part="tick">
    <path class="gap" d="M28.6 23 H39.4 A5.6 5.6 0 0 1 45 28.6 V39.4 A5.6 5.6 0 0 1 39.4 45 H28.6 A5.6 5.6 0 0 1 23 39.4 V28.6 A5.6 5.6 0 0 1 28.6 23 Z"/>
    <path d="M28.6 23 H39.4 A5.6 5.6 0 0 1 45 28.6 V39.4 A5.6 5.6 0 0 1 39.4 45 H28.6 A5.6 5.6 0 0 1 23 39.4 V28.6 A5.6 5.6 0 0 1 28.6 23 Z"/>
    <path class="ko" d="M28.88 34.34 Q27.53 35.68 28.88 37.02 L32.19 40.33 Q32.75 40.9 33.27 40.29 L39.57 32.9 Q40.81 31.46 39.36 30.22 L39.13 30.03 Q37.68 28.79 36.45 30.24 L33.03 34.25 Q32.51 34.85 31.95 34.29 L31.47 33.82 Q30.43 32.78 29.4 33.82 Z"/>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z"/>
    <path d="M11 11.6 L27 11.6 M11 19.6 L22 19.6 M11 27.6 L17 27.6"/>
    </g>
    <g data-part="tick">
    <path class="s ac" d="M28.6 23 H39.4 A5.6 5.6 0 0 1 45 28.6 V39.4 A5.6 5.6 0 0 1 39.4 45 H28.6 A5.6 5.6 0 0 1 23 39.4 V28.6 A5.6 5.6 0 0 1 28.6 23 Z"/>
    <path d="M28.98 34.23 L32.63 37.88 L39.24 30.12"/>
    </g>`,
  pen: { 0: [29, 7.4] },
  parts: { page: null, tick: null },
  motion: [
    { verb: "press", part: "page", depth: 1.2, sfx: "none" },
    { verb: "pop", part: "tick", scale: 1.14, sfx: "success", delay: 130 },
  ],
};
