// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "clock-arrow-left", label: "Clock arrow left", group: "Clocks & alarms", story: "Hands jump, arrow darts", color: "#2FA8F0", accent: "#9B6BFF",
  body: "metal", size: 0.8,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="face0">
    <path class="sh" d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z" fill="#2782be" transform="translate(0 1.6)"/>
    <path d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z" fill="#2FA8F0"/>
    <g data-part="hands0">
    <path d="M24 24 V12.6 M24 24 L32.4 28.8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#7754c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#9B6BFF"/>
    <path d="M39.7 34.6 Q39.7 33.15 38.25 33.15 L33.35 33.15 Q31.9 33.15 31.9 34.6 L31.9 34.6 Q31.9 36.05 33.35 36.05 L38.25 36.05 Q39.7 36.05 39.7 34.6 Z" fill="#fff"/>
    <path d="M35.2 38.1 Q36.23 37.07 35.2 36.05 L34.32 35.17 Q33.75 34.6 34.32 34.03 L35.2 33.15 Q36.23 32.13 35.2 31.1 L35.2 31.1 Q34.17 30.07 33.15 31.1 L30.22 34.03 Q29.65 34.6 30.22 35.17 L33.15 38.1 Q34.17 39.13 35.2 38.1 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="face0">
    <path class="gap" d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z"/>
    <path d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z"/>
    <g data-part="hands0">
    <path class="ko" d="M24.4 26 Q26 26 26 24.4 L26 13.6 Q26 12 24.4 12 L23.6 12 Q22 12 22 13.6 L22 24.4 Q22 26 23.6 26 Z"/>
    <path class="ko" d="M22.41 24.35 Q21.65 25.76 23.06 26.52 L30.24 30.4 Q31.65 31.16 32.41 29.75 L32.79 29.05 Q33.55 27.64 32.14 26.88 L24.96 23 Q23.55 22.24 22.79 23.65 Z"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M39.7 34.6 Q39.7 33.15 38.25 33.15 L33.35 33.15 Q31.9 33.15 31.9 34.6 L31.9 34.6 Q31.9 36.05 33.35 36.05 L38.25 36.05 Q39.7 36.05 39.7 34.6 Z"/>
    <path class="ko" d="M35.2 38.1 Q36.23 37.07 35.2 36.05 L34.32 35.17 Q33.75 34.6 34.32 34.03 L35.2 33.15 Q36.23 32.13 35.2 31.1 L35.2 31.1 Q34.17 30.07 33.15 31.1 L30.22 34.03 Q29.65 34.6 30.22 35.17 L33.15 38.1 Q34.17 39.13 35.2 38.1 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="face0">
    <path class="s" d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z"/>
    <g data-part="hands0">
    <path d="M24 12.6 V24 L32.4 28.8"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M39.7 34.6 L31.9 34.6 M35.2 38.1 L31.7 34.6 L35.2 31.1"/>
    </g>`,
  pen: { 0: [69.2, 7.4] },
  parts: { base: null, face0: "base", hands0: "face0", mark: null },
  motion: [
    { verb: "spin", part: "hands0", pivot: [24, 24], style: "tick", step: 90, steps: 4 },
    { part: "mark", verb: "slide", by: [-3.4, 0], hold: 70, sfx: "glide", delay: 150 },
  ],
};
