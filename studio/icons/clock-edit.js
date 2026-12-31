// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "clock-edit", label: "Clock edit", group: "Clocks & alarms", story: "Hands jump, pencil scribbles", color: "#2FA8F0", accent: "#FF8F4A",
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
    <path class="sh" d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z" fill="#c16f43" transform="translate(0 1.1)"/>
    <path d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z" fill="#FF8F4A"/>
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
    <path class="gap" d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z"/>
    <path d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z"/>
    <path class="ko" d="M35.95 29.72 A.9 .9 0 0 1 37.23 28.44 L41.76 32.97 A.9 .9 0 0 1 40.48 34.25 Z"/>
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
    <path class="s ac" d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z"/>
    <path class="dt" d="M28.95 36.44 L33.76 41.25"/>
    </g>`,
  pen: { 0: [69.2, 7.4] },
  parts: { base: null, face0: "base", hands0: "face0", mark: null },
  motion: [
    { verb: "spin", part: "hands0", pivot: [24, 24], style: "tick", step: 90, steps: 4 },
    { verb: "ring", part: "mark", pivot: [41.6, 28.6], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150 },
  ],
};
