// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "audit-log", label: "Audit log", group: "Running & uptime", story: "Who did what, and when", color: "#4A90FF", accent: "#2FC274",
  body: "ui", size: 0.5,
  glass: { front: ["shield"], back: ["page"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M8 3.4 H31 A5 5 0 0 1 36 8.4 V39.4 A5 5 0 0 1 31 44.4 H8 A5 5 0 0 1 3 39.4 V8.4 A5 5 0 0 1 8 3.4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M8 3.4 H31 A5 5 0 0 1 36 8.4 V39.4 A5 5 0 0 1 31 44.4 H8 A5 5 0 0 1 3 39.4 V8.4 A5 5 0 0 1 8 3.4 Z" fill="#4A90FF"/>
    <path d="M17.4 12 L29 12 M17.4 21 L26 21 M17.4 30 L22 30" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="10.4" cy="12" r="2.2" fill="#fff"/>
    <circle cx="10.4" cy="21" r="2.2" fill="#fff"/>
    <circle cx="10.4" cy="30" r="2.2" fill="#fff"/>
    </g>
    <g data-part="shield">
    <path class="sh" d="M33 20 C36 21.6 39.6 22.6 43 22.8 A2 2 0 0 1 45 24.8 V32 C45 38.6 39.6 43 33 45.4 C26.4 43 21 38.6 21 32 V24.8 A2 2 0 0 1 23 22.8 C26.4 22.6 30 21.6 33 20 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M33 20 C36 21.6 39.6 22.6 43 22.8 A2 2 0 0 1 45 24.8 V32 C45 38.6 39.6 43 33 45.4 C26.4 43 21 38.6 21 32 V24.8 A2 2 0 0 1 23 22.8 C26.4 22.6 30 21.6 33 20 Z" fill="#2FC274"/>
    <path d="M28.16 32.82 L31.68 36.34 L38.06 28.86" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path class="gap" d="M8 3.4 H31 A5 5 0 0 1 36 8.4 V39.4 A5 5 0 0 1 31 44.4 H8 A5 5 0 0 1 3 39.4 V8.4 A5 5 0 0 1 8 3.4 Z"/>
    <path d="M8 3.4 H31 A5 5 0 0 1 36 8.4 V39.4 A5 5 0 0 1 31 44.4 H8 A5 5 0 0 1 3 39.4 V8.4 A5 5 0 0 1 8 3.4 Z"/>
    <path class="ko" d="M17.4 12.14 Q17.4 13.84 19.1 13.84 L27.3 13.84 Q29 13.84 29 12.14 L29 11.86 Q29 10.16 27.3 10.16 L19.1 10.16 Q17.4 10.16 17.4 11.86 Z"/>
    <path class="ko" d="M17.4 21.14 Q17.4 22.84 19.1 22.84 L24.3 22.84 Q26 22.84 26 21.14 L26 20.86 Q26 19.16 24.3 19.16 L19.1 19.16 Q17.4 19.16 17.4 20.86 Z"/>
    <path class="ko" d="M17.4 30.14 Q17.4 31.84 19.1 31.84 L20.3 31.84 Q22 31.84 22 30.14 L22 29.86 Q22 28.16 20.3 28.16 L19.1 28.16 Q17.4 28.16 17.4 29.86 Z"/>
    <circle class="ko" cx="10.4" cy="12" r="2.2"/>
    <circle class="ko" cx="10.4" cy="21" r="2.2"/>
    <circle class="ko" cx="10.4" cy="30" r="2.2"/>
    </g>
    <g data-part="shield">
    <path class="gap" d="M33 20 C36 21.6 39.6 22.6 43 22.8 A2 2 0 0 1 45 24.8 V32 C45 38.6 39.6 43 33 45.4 C26.4 43 21 38.6 21 32 V24.8 A2 2 0 0 1 23 22.8 C26.4 22.6 30 21.6 33 20 Z"/>
    <path d="M33 20 C36 21.6 39.6 22.6 43 22.8 A2 2 0 0 1 45 24.8 V32 C45 38.6 39.6 43 33 45.4 C26.4 43 21 38.6 21 32 V24.8 A2 2 0 0 1 23 22.8 C26.4 22.6 30 21.6 33 20 Z"/>
    <path class="ko" d="M28.06 32.92 Q26.86 34.12 28.06 35.32 L31.22 38.48 Q31.79 39.04 32.31 38.43 L38.35 31.34 Q39.46 30.05 38.16 28.95 L37.96 28.77 Q36.66 27.67 35.56 28.96 L32.09 33.03 Q31.57 33.64 31.01 33.07 L30.52 32.58 Q29.46 31.52 28.4 32.58 Z"/>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M8 3.4 H31 A5 5 0 0 1 36 8.4 V39.4 A5 5 0 0 1 31 44.4 H8 A5 5 0 0 1 3 39.4 V8.4 A5 5 0 0 1 8 3.4 Z"/>
    <path d="M17.4 12 L29 12 M17.4 21 L26 21 M17.4 30 L22 30"/>
    <circle class="dot" cx="10.4" cy="12" r="1.87"/>
    <circle class="dot" cx="10.4" cy="21" r="1.87"/>
    <circle class="dot" cx="10.4" cy="30" r="1.87"/>
    </g>
    <g data-part="shield">
    <path class="s ac" d="M33 20 C36 21.6 39.6 22.6 43 22.8 A2 2 0 0 1 45 24.8 V32 C45 38.6 39.6 43 33 45.4 C26.4 43 21 38.6 21 32 V24.8 A2 2 0 0 1 23 22.8 C26.4 22.6 30 21.6 33 20 Z"/>
    <path d="M28.16 32.82 L31.68 36.34 L38.06 28.86"/>
    </g>`,
  pen: { 0: [29, 7.4], 5: [15.2, 6.2] },
  parts: { page: null, shield: null },
  motion: [
    { verb: "press", part: "page", depth: 1.4, sfx: "write" },
    { verb: "pop", part: "shield", scale: 1.12, sfx: "none", delay: 120 },
  ],
};
