// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "clock-user", label: "Clock user", group: "Clocks & alarms", story: "Hands jump, face nods", color: "#2FA8F0", accent: "#20C997",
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
    <path class="sh" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#20C997"/>
    </g>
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
    <path class="gap" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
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
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 0: [69.2, 7.4] },
  parts: { base: null, face0: "base", hands0: "face0", mark: null, face: "mark" },
  motion: [
    { verb: "spin", part: "hands0", pivot: [24, 24], style: "tick", step: 90, steps: 4 },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
