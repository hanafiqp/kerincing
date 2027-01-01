// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "build-passed", label: "Build passed", group: "Running & uptime", story: "Green at the first try", color: "#7C8DB5", accent: "#2FC274",
  body: "ui", size: 0.5,
  glass: { front: ["label"], back: ["state"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="label">
    <path class="sh" d="M9 12 H25 V36 H9 A6 6 0 0 1 3 30 V18 A6 6 0 0 1 9 12 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M9 12 H25 V36 H9 A6 6 0 0 1 3 30 V18 A6 6 0 0 1 9 12 Z" fill="#7C8DB5"/>
    <path d="M11.2 19.6 L7.4 24 L11.2 28.4 M16.8 19.6 L20.6 24 L16.8 28.4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="state">
    <path class="sh" d="M25 12 H39 A6 6 0 0 1 45 18 V30 A6 6 0 0 1 39 36 H25 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M25 12 H39 A6 6 0 0 1 45 18 V30 A6 6 0 0 1 39 36 H25 Z" fill="#2FC274"/>
    <path d="M30.16 24.22 L33.68 27.74 L40.06 20.26" fill="none" stroke="#fff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="label">
    <path class="gap" d="M9 12 H25 V36 H9 A6 6 0 0 1 3 30 V18 A6 6 0 0 1 9 12 Z"/>
    <path d="M9 12 H25 V36 H9 A6 6 0 0 1 3 30 V18 A6 6 0 0 1 9 12 Z"/>
    <path class="ko" d="M11.11 19.52 Q9.97 18.54 8.99 19.68 L5.78 23.39 Q5.26 24 5.78 24.61 L8.99 28.32 Q9.97 29.46 11.11 28.48 L11.29 28.32 Q12.43 27.34 11.45 26.21 L10.06 24.61 Q9.54 24 10.06 23.39 L11.45 21.79 Q12.43 20.66 11.29 19.68 Z"/>
    <path class="ko" d="M16.71 19.68 Q15.57 20.66 16.55 21.79 L17.94 23.39 Q18.46 24 17.94 24.61 L16.55 26.21 Q15.57 27.34 16.71 28.32 L16.89 28.48 Q18.03 29.46 19.01 28.32 L22.22 24.61 Q22.74 24 22.22 23.39 L19.01 19.68 Q18.03 18.54 16.89 19.52 Z"/>
    </g>
    <g data-part="state">
    <path class="gap" d="M25 12 H39 A6 6 0 0 1 45 18 V30 A6 6 0 0 1 39 36 H25 Z"/>
    <path d="M25 12 H39 A6 6 0 0 1 45 18 V30 A6 6 0 0 1 39 36 H25 Z"/>
    <path class="ko" d="M30.05 24.33 Q28.71 25.67 30.05 27.01 L33.23 30.2 Q33.8 30.76 34.32 30.15 L40.39 23.04 Q41.62 21.59 40.18 20.36 L39.94 20.16 Q38.5 18.93 37.27 20.37 L34.08 24.11 Q33.56 24.72 32.99 24.15 L32.59 23.74 Q31.61 22.77 30.64 23.74 Z"/>
    </g>`,
  line: `
    <g data-part="label">
    <path class="s" d="M9 12 H25 V36 H9 A6 6 0 0 1 3 30 V18 A6 6 0 0 1 9 12 Z"/>
    <path d="M11.2 19.6 L7.4 24 L11.2 28.4 M16.8 19.6 L20.6 24 L16.8 28.4"/>
    </g>
    <g data-part="state">
    <path class="s ac" d="M25 12 H39 A6 6 0 0 1 45 18 V30 A6 6 0 0 1 39 36 H25 Z"/>
    <path d="M30.16 24.22 L33.68 27.74 L40.06 20.26"/>
    </g>`,
  pen: { 0: [2.6, 6.3], 2: [24.8, 6.2] },
  parts: { label: null, state: null },
  motion: [
    { verb: "pop", part: "state", scale: 1.1, sfx: "success" },
  ],
};
