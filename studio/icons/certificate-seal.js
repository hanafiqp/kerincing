// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "certificate-seal", label: "Certificate seal", group: "Plans & scans", story: "Signed and sealed", color: "#4A90FF", accent: "#FFBE2E",
  body: "paper", size: 0.4,
  glass: { front: ["paper"], back: [], top: ["seal"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="paper">
    <path class="sh" d="M7 5 H41 A4 4 0 0 1 45 9 V31 A4 4 0 0 1 41 35 H7 A4 4 0 0 1 3 31 V9 A4 4 0 0 1 7 5 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M7 5 H41 A4 4 0 0 1 45 9 V31 A4 4 0 0 1 41 35 H7 A4 4 0 0 1 3 31 V9 A4 4 0 0 1 7 5 Z" fill="#4A90FF"/>
    <path d="M11 14 L31 14 M11 21 L24 21" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="seal">
    <path class="sh" d="M34 20.26 A2.94 2.94 0 0 1 38.98 22.07 A2.94 2.94 0 0 1 41.62 26.66 A2.94 2.94 0 0 1 40.7 31.87 A2.94 2.94 0 0 1 36.65 35.27 A2.94 2.94 0 0 1 31.35 35.27 A2.94 2.94 0 0 1 27.3 31.87 A2.94 2.94 0 0 1 26.38 26.66 A2.94 2.94 0 0 1 29.02 22.07 A2.94 2.94 0 0 1 34 20.26 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M34 20.26 A2.94 2.94 0 0 1 38.98 22.07 A2.94 2.94 0 0 1 41.62 26.66 A2.94 2.94 0 0 1 40.7 31.87 A2.94 2.94 0 0 1 36.65 35.27 A2.94 2.94 0 0 1 31.35 35.27 A2.94 2.94 0 0 1 27.3 31.87 A2.94 2.94 0 0 1 26.38 26.66 A2.94 2.94 0 0 1 29.02 22.07 A2.94 2.94 0 0 1 34 20.26 Z" fill="#FFBE2E"/>
    <path class="sh" d="M29 34 L27.4 45.4 L34 41.4 L40.6 45.4 L39 34 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M29 34 L27.4 45.4 L34 41.4 L40.6 45.4 L39 34 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="paper">
    <path class="gap" d="M7 5 H41 A4 4 0 0 1 45 9 V31 A4 4 0 0 1 41 35 H7 A4 4 0 0 1 3 31 V9 A4 4 0 0 1 7 5 Z"/>
    <path d="M7 5 H41 A4 4 0 0 1 45 9 V31 A4 4 0 0 1 41 35 H7 A4 4 0 0 1 3 31 V9 A4 4 0 0 1 7 5 Z"/>
    <path class="ko" d="M11 14.14 Q11 15.84 12.7 15.84 L29.3 15.84 Q31 15.84 31 14.14 L31 13.86 Q31 12.16 29.3 12.16 L12.7 12.16 Q11 12.16 11 13.86 Z"/>
    <path class="ko" d="M11 21.14 Q11 22.84 12.7 22.84 L22.3 22.84 Q24 22.84 24 21.14 L24 20.86 Q24 19.16 22.3 19.16 L12.7 19.16 Q11 19.16 11 20.86 Z"/>
    </g>
    <g data-part="seal">
    <path class="gap" d="M34 20.26 A2.94 2.94 0 0 1 38.98 22.07 A2.94 2.94 0 0 1 41.62 26.66 A2.94 2.94 0 0 1 40.7 31.87 A2.94 2.94 0 0 1 36.65 35.27 A2.94 2.94 0 0 1 31.35 35.27 A2.94 2.94 0 0 1 27.3 31.87 A2.94 2.94 0 0 1 26.38 26.66 A2.94 2.94 0 0 1 29.02 22.07 A2.94 2.94 0 0 1 34 20.26 Z"/>
    <path d="M34 20.26 A2.94 2.94 0 0 1 38.98 22.07 A2.94 2.94 0 0 1 41.62 26.66 A2.94 2.94 0 0 1 40.7 31.87 A2.94 2.94 0 0 1 36.65 35.27 A2.94 2.94 0 0 1 31.35 35.27 A2.94 2.94 0 0 1 27.3 31.87 A2.94 2.94 0 0 1 26.38 26.66 A2.94 2.94 0 0 1 29.02 22.07 A2.94 2.94 0 0 1 34 20.26 Z"/>
    <path class="gap" d="M29 34 L27.4 45.4 L34 41.4 L40.6 45.4 L39 34 Z"/>
    <path d="M29 34 L27.4 45.4 L34 41.4 L40.6 45.4 L39 34 Z"/>
    </g>`,
  line: `
    <g data-part="paper">
    <path class="s" d="M7 5 H41 A4 4 0 0 1 45 9 V31 A4 4 0 0 1 41 35 H7 A4 4 0 0 1 3 31 V9 A4 4 0 0 1 7 5 Z"/>
    <path d="M11 14 L31 14 M11 21 L24 21"/>
    </g>
    <g data-part="seal">
    <path class="s ac" d="M34 20.26 A2.94 2.94 0 0 1 38.98 22.07 A2.94 2.94 0 0 1 41.62 26.66 A2.94 2.94 0 0 1 40.7 31.87 A2.94 2.94 0 0 1 36.65 35.27 A2.94 2.94 0 0 1 31.35 35.27 A2.94 2.94 0 0 1 27.3 31.87 A2.94 2.94 0 0 1 26.38 26.66 A2.94 2.94 0 0 1 29.02 22.07 A2.94 2.94 0 0 1 34 20.26 Z"/>
    <path class="s ac" d="M29 34 L27.4 45.4 L34 41.4 L40.6 45.4 L39 34 Z"/>
    </g>`,
  pen: { 0: [41, 7.4] },
  parts: { paper: null, seal: null },
  motion: [
    { verb: "press", part: "seal", depth: 2.4, sfx: "stamp" },
  ],
};
