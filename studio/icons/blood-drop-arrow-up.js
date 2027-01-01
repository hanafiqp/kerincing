// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "blood-drop-arrow-up", label: "Blood drop arrow up", group: "Care actions", story: "Drop falls, arrow darts", color: "#EF4444", accent: "#2FC274",
  body: "ui", size: 0.2,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="drop">
    <path class="sh" d="M24 5 C29 12 37 20 37 29 A13 13 0 0 1 11 29 C11 20 19 12 24 5 Z" fill="#C42B2B" transform="translate(0 1.6)"/>
    <path d="M24 5 C29 12 37 20 37 29 A13 13 0 0 1 11 29 C11 20 19 12 24 5 Z" fill="#EF4444"/>
    <path d="M22 24.5 H26 V28 H29.5 V32 H26 V35.5 H22 V32 H18.5 V28 H22 Z" fill="#FFF6F6"/>
    <path class="hl" d="M15 30 A9 9 0 0 1 17.5 21.5" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2.2" stroke-linecap="round"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#2FC274"/>
    <path d="M35.6 38.7 Q37.05 38.7 37.05 37.25 L37.05 32.35 Q37.05 30.9 35.6 30.9 L35.6 30.9 Q34.15 30.9 34.15 32.35 L34.15 37.25 Q34.15 38.7 35.6 38.7 Z" fill="#fff"/>
    <path d="M32.1 34.2 Q33.13 35.23 34.15 34.2 L35.03 33.32 Q35.6 32.75 36.17 33.32 L37.05 34.2 Q38.07 35.23 39.1 34.2 L39.1 34.2 Q40.13 33.17 39.1 32.15 L36.17 29.22 Q35.6 28.65 35.03 29.22 L32.1 32.15 Q31.07 33.17 32.1 34.2 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="drop">
    <path d="M24 5 C29 12 37 20 37 29 A13 13 0 0 1 11 29 C11 20 19 12 24 5 Z"/>
    <path class="ko" d="M22 24.5 H26 V28 H29.5 V32 H26 V35.5 H22 V32 H18.5 V28 H22 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M35.6 38.7 Q37.05 38.7 37.05 37.25 L37.05 32.35 Q37.05 30.9 35.6 30.9 L35.6 30.9 Q34.15 30.9 34.15 32.35 L34.15 37.25 Q34.15 38.7 35.6 38.7 Z"/>
    <path class="ko" d="M32.1 34.2 Q33.13 35.23 34.15 34.2 L35.03 33.32 Q35.6 32.75 36.17 33.32 L37.05 34.2 Q38.07 35.23 39.1 34.2 L39.1 34.2 Q40.13 33.17 39.1 32.15 L36.17 29.22 Q35.6 28.65 35.03 29.22 L32.1 32.15 Q31.07 33.17 32.1 34.2 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="drop">
    <path class="s" d="M24 5 C29 12 37 20 37 29 A13 13 0 0 1 11 29 C11 20 19 12 24 5 Z"/>
    <path class="s lt" d="M22 24.5 H26 V28 H29.5 V32 H26 V35.5 H22 V32 H18.5 V28 H22 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M35.6 38.7 L35.6 30.9 M32.1 34.2 L35.6 30.7 L39.1 34.2"/>
    </g>`,
  pen: { 0: [9.8, 6.8], 1: "M24 25.38 L24 34.63 M19.38 30 L28.63 30" },
  parts: { base: null, drop: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, 2.4], hold: 50, sfx: "drip", part: "base" },
    { part: "mark", verb: "slide", by: [0, -3.4], hold: 70, sfx: "rise", delay: 150 },
  ],
};
