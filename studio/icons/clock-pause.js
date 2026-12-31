// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "clock-pause", label: "Clock pause", group: "Clocks & alarms", story: "Hands jump, bars press in", color: "#2FA8F0", accent: "#FF8F4A",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c16f43" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF8F4A"/>
    <path d="M32.9 30.7 H33.8 A.9 .9 0 0 1 34.7 31.6 V37.6 A.9 .9 0 0 1 33.8 38.5 H32.9 A.9 .9 0 0 1 32 37.6 V31.6 A.9 .9 0 0 1 32.9 30.7 Z" fill="#fff"/>
    <path d="M37.4 30.7 H38.3 A.9 .9 0 0 1 39.2 31.6 V37.6 A.9 .9 0 0 1 38.3 38.5 H37.4 A.9 .9 0 0 1 36.5 37.6 V31.6 A.9 .9 0 0 1 37.4 30.7 Z" fill="#fff"/>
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
    <path class="ko" d="M32.9 30.7 H33.8 A.9 .9 0 0 1 34.7 31.6 V37.6 A.9 .9 0 0 1 33.8 38.5 H32.9 A.9 .9 0 0 1 32 37.6 V31.6 A.9 .9 0 0 1 32.9 30.7 Z"/>
    <path class="ko" d="M37.4 30.7 H38.3 A.9 .9 0 0 1 39.2 31.6 V37.6 A.9 .9 0 0 1 38.3 38.5 H37.4 A.9 .9 0 0 1 36.5 37.6 V31.6 A.9 .9 0 0 1 37.4 30.7 Z"/>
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
    <path class="s lt" d="M32.9 30.7 H33.8 A.9 .9 0 0 1 34.7 31.6 V37.6 A.9 .9 0 0 1 33.8 38.5 H32.9 A.9 .9 0 0 1 32 37.6 V31.6 A.9 .9 0 0 1 32.9 30.7 Z"/>
    <path class="s lt" d="M37.4 30.7 H38.3 A.9 .9 0 0 1 39.2 31.6 V37.6 A.9 .9 0 0 1 38.3 38.5 H37.4 A.9 .9 0 0 1 36.5 37.6 V31.6 A.9 .9 0 0 1 37.4 30.7 Z"/>
    </g>`,
  pen: { 0: [69.2, 7.4] },
  parts: { base: null, face0: "base", hands0: "face0", mark: null },
  motion: [
    { verb: "spin", part: "hands0", pivot: [24, 24], style: "tick", step: 90, steps: 4 },
    { part: "mark", verb: "press", depth: 1.8, beats: 2, sfx: "pause", delay: 150 },
  ],
};
