// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "payslip", label: "Payslip", group: "Business papers", story: "Finally, the twenty-fifth", color: "#2FC274", accent: "#FFBE2E",
  body: "paper", size: 0.5,
  glass: { front: ["note"], back: ["page"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z" fill="#2FC274"/>
    <path d="M11 11.6 L27 11.6 M11 19.6 L22 19.6" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="note">
    <path class="sh" d="M17.6 26 H41.8 A3.6 3.6 0 0 1 45.4 29.6 V39.4 A3.6 3.6 0 0 1 41.8 43 H17.6 A3.6 3.6 0 0 1 14 39.4 V29.6 A3.6 3.6 0 0 1 17.6 26 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M17.6 26 H41.8 A3.6 3.6 0 0 1 45.4 29.6 V39.4 A3.6 3.6 0 0 1 41.8 43 H17.6 A3.6 3.6 0 0 1 14 39.4 V29.6 A3.6 3.6 0 0 1 17.6 26 Z" fill="#FFBE2E"/>
    <path d="M19 34.5 L20 34.5 M39.4 34.5 L40.4 34.5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="29.7" cy="34.5" r="4" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path class="gap" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z"/>
    <path d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z"/>
    <path class="ko" d="M11 11.74 Q11 13.44 12.7 13.44 L25.3 13.44 Q27 13.44 27 11.74 L27 11.46 Q27 9.76 25.3 9.76 L12.7 9.76 Q11 9.76 11 11.46 Z"/>
    <path class="ko" d="M11 19.74 Q11 21.44 12.7 21.44 L20.3 21.44 Q22 21.44 22 19.74 L22 19.46 Q22 17.76 20.3 17.76 L12.7 17.76 Q11 17.76 11 19.46 Z"/>
    </g>
    <g data-part="note">
    <path class="gap" d="M17.6 26 H41.8 A3.6 3.6 0 0 1 45.4 29.6 V39.4 A3.6 3.6 0 0 1 41.8 43 H17.6 A3.6 3.6 0 0 1 14 39.4 V29.6 A3.6 3.6 0 0 1 17.6 26 Z"/>
    <path d="M17.6 26 H41.8 A3.6 3.6 0 0 1 45.4 29.6 V39.4 A3.6 3.6 0 0 1 41.8 43 H17.6 A3.6 3.6 0 0 1 14 39.4 V29.6 A3.6 3.6 0 0 1 17.6 26 Z"/>
    <path class="ko" d="M19 35.62 Q19 36.12 19.5 36.12 L19.5 36.12 Q20 36.12 20 35.62 L20 33.38 Q20 32.88 19.5 32.88 L19.5 32.88 Q19 32.88 19 33.38 Z"/>
    <path class="ko" d="M39.4 35.62 Q39.4 36.12 39.9 36.12 L39.9 36.12 Q40.4 36.12 40.4 35.62 L40.4 33.38 Q40.4 32.88 39.9 32.88 L39.9 32.88 Q39.4 32.88 39.4 33.38 Z"/>
    <circle class="ko" cx="29.7" cy="34.5" r="4"/>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z"/>
    <path d="M11 11.6 L27 11.6 M11 19.6 L22 19.6"/>
    </g>
    <g data-part="note">
    <path class="s ac" d="M17.6 26 H41.8 A3.6 3.6 0 0 1 45.4 29.6 V39.4 A3.6 3.6 0 0 1 41.8 43 H17.6 A3.6 3.6 0 0 1 14 39.4 V29.6 A3.6 3.6 0 0 1 17.6 26 Z"/>
    <path d="M19 34.5 L20 34.5 M39.4 34.5 L40.4 34.5"/>
    <circle class="dot" cx="29.7" cy="34.5" r="3.4"/>
    </g>`,
  pen: { 0: [29.6, 7.4], 2: [31.4, 6.5] },
  parts: { page: null, note: null },
  motion: [
    { verb: "press", part: "page", depth: 1.2, sfx: "none" },
    { verb: "pop", part: "note", scale: 1.14, sfx: "coin", delay: 130 },
  ],
};
