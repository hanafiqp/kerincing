// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "badge-count", label: "Badge count", group: "UI parts", story: "Three things are waiting", color: "#4A90FF", accent: "#FF5263",
  body: "ui", size: 0.5,
  glass: { front: ["count"], back: ["app"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="app">
    <path class="sh" d="M12 10 H29 A9 9 0 0 1 38 19 V36 A9 9 0 0 1 29 45 H12 A9 9 0 0 1 3 36 V19 A9 9 0 0 1 12 10 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M12 10 H29 A9 9 0 0 1 38 19 V36 A9 9 0 0 1 29 45 H12 A9 9 0 0 1 3 36 V19 A9 9 0 0 1 12 10 Z" fill="#4A90FF"/>
    </g>
    <g data-part="count">
    <path class="sh" d="M24.4 13 A10.6 10.6 0 1 0 45.6 13 A10.6 10.6 0 1 0 24.4 13 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M24.4 13 A10.6 10.6 0 1 0 45.6 13 A10.6 10.6 0 1 0 24.4 13 Z" fill="#FF5263"/>
    <path d="M31.6 8 L38 8 L34.6 12.2 L38.4 14.4 L36.4 18 L31.8 17.6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="app">
    <path class="gap" d="M12 10 H29 A9 9 0 0 1 38 19 V36 A9 9 0 0 1 29 45 H12 A9 9 0 0 1 3 36 V19 A9 9 0 0 1 12 10 Z"/>
    <path d="M12 10 H29 A9 9 0 0 1 38 19 V36 A9 9 0 0 1 29 45 H12 A9 9 0 0 1 3 36 V19 A9 9 0 0 1 12 10 Z"/>
    </g>
    <g data-part="count">
    <path class="gap" d="M24.4 13 A10.6 10.6 0 1 0 45.6 13 A10.6 10.6 0 1 0 24.4 13 Z"/>
    <path d="M24.4 13 A10.6 10.6 0 1 0 45.6 13 A10.6 10.6 0 1 0 24.4 13 Z"/>
    <path class="ko" d="M31.6 8.12 Q31.6 9.62 33.1 9.62 L33.8 9.62 Q34.6 9.62 34.1 10.24 L32.65 12.03 Q32.15 12.65 32.84 13.05 L35.57 14.63 Q36.21 15 35.85 15.65 L35.85 15.65 Q35.49 16.3 34.76 16.23 L33.43 16.12 Q31.94 15.99 31.81 17.48 L31.79 17.72 Q31.66 19.21 33.15 19.34 L36.51 19.64 Q37.31 19.7 37.69 19.01 L40.2 14.49 Q40.59 13.8 39.9 13.39 L37.74 12.15 Q37.05 11.75 37.55 11.13 L40.89 7 Q41.4 6.38 40.6 6.38 L33.1 6.38 Q31.6 6.38 31.6 7.88 Z"/>
    </g>`,
  line: `
    <g data-part="app">
    <path class="s" d="M12 10 H29 A9 9 0 0 1 38 19 V36 A9 9 0 0 1 29 45 H12 A9 9 0 0 1 3 36 V19 A9 9 0 0 1 12 10 Z"/>
    </g>
    <g data-part="count">
    <path class="s ac" d="M24.4 13 A10.6 10.6 0 1 0 45.6 13 A10.6 10.6 0 1 0 24.4 13 Z"/>
    <path d="M31.6 8 L38 8 L34.6 12.2 L38.4 14.4 L36.4 18 L31.8 17.6"/>
    </g>`,
  pen: { 0: [42.8, 7.4] },
  parts: { app: null, count: null },
  motion: [
    { verb: "pop", part: "count", scale: 1.16, sfx: "ping" },
  ],
};
