// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "coins-stack-sync", label: "Coins stack sync", group: "Money states", story: "Coins stack, arrows turn", color: "#FFBE2E", accent: "#16C1C8", accent2: "#FF8A3D",
  body: "metal", size: 0.2,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="left">
    <path class="sh" d="M7 34 H20 A3 3 0 0 1 23 37 V39.6 A3 3 0 0 1 20 42.6 H7 A3 3 0 0 1 4 39.6 V37 A3 3 0 0 1 7 34 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M7 34 H20 A3 3 0 0 1 23 37 V39.6 A3 3 0 0 1 20 42.6 H7 A3 3 0 0 1 4 39.6 V37 A3 3 0 0 1 7 34 Z" fill="#FF8A3D"/>
    <path class="sh" d="M7 24.6 H20 A3 3 0 0 1 23 27.6 V30.2 A3 3 0 0 1 20 33.2 H7 A3 3 0 0 1 4 30.2 V27.6 A3 3 0 0 1 7 24.6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M7 24.6 H20 A3 3 0 0 1 23 27.6 V30.2 A3 3 0 0 1 20 33.2 H7 A3 3 0 0 1 4 30.2 V27.6 A3 3 0 0 1 7 24.6 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="right">
    <path class="sh" d="M28 34 H41 A3 3 0 0 1 44 37 V39.6 A3 3 0 0 1 41 42.6 H28 A3 3 0 0 1 25 39.6 V37 A3 3 0 0 1 28 34 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M28 34 H41 A3 3 0 0 1 44 37 V39.6 A3 3 0 0 1 41 42.6 H28 A3 3 0 0 1 25 39.6 V37 A3 3 0 0 1 28 34 Z" fill="#FFBE2E"/>
    <path class="sh" d="M28 24.6 H41 A3 3 0 0 1 44 27.6 V30.2 A3 3 0 0 1 41 33.2 H28 A3 3 0 0 1 25 30.2 V27.6 A3 3 0 0 1 28 24.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M28 24.6 H41 A3 3 0 0 1 44 27.6 V30.2 A3 3 0 0 1 41 33.2 H28 A3 3 0 0 1 25 30.2 V27.6 A3 3 0 0 1 28 24.6 Z" fill="#FFBE2E"/>
    <path class="sh" d="M28 15.2 H41 A3 3 0 0 1 44 18.2 V20.8 A3 3 0 0 1 41 23.8 H28 A3 3 0 0 1 25 20.8 V18.2 A3 3 0 0 1 28 15.2 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M28 15.2 H41 A3 3 0 0 1 44 18.2 V20.8 A3 3 0 0 1 41 23.8 H28 A3 3 0 0 1 25 20.8 V18.2 A3 3 0 0 1 28 15.2 Z" fill="#FFBE2E"/>
    <path class="sh" d="M28 5.8 H41 A3 3 0 0 1 44 8.8 V11.4 A3 3 0 0 1 41 14.4 H28 A3 3 0 0 1 25 11.4 V8.8 A3 3 0 0 1 28 5.8 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M28 5.8 H41 A3 3 0 0 1 44 8.8 V11.4 A3 3 0 0 1 41 14.4 H28 A3 3 0 0 1 25 11.4 V8.8 A3 3 0 0 1 28 5.8 Z" fill="#FFBE2E"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z" fill="#1494a0" transform="translate(0 1.1)"/>
    <path d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z" fill="#16C1C8"/>
    <path d="M31.08 31.99 A5.22 5.22 0 0 1 40.57 32.99 L38.43 33.68 A2.97 2.97 0 0 0 33.02 33.11 Z" fill="#fff"/>
    <path d="M40.12 37.21 A5.22 5.22 0 0 1 30.63 36.21 L32.77 35.52 A2.97 2.97 0 0 0 38.18 36.09 Z" fill="#fff"/>
    <path d="M36.75 34.18 L42.15 32.21 L39.4 36.14 Z" fill="#fff"/>
    <path d="M34.45 35.02 L29.05 36.99 L31.8 33.06 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="left">
    <path class="gap" d="M7 34 H20 A3 3 0 0 1 23 37 V39.6 A3 3 0 0 1 20 42.6 H7 A3 3 0 0 1 4 39.6 V37 A3 3 0 0 1 7 34 Z"/>
    <path d="M7 34 H20 A3 3 0 0 1 23 37 V39.6 A3 3 0 0 1 20 42.6 H7 A3 3 0 0 1 4 39.6 V37 A3 3 0 0 1 7 34 Z"/>
    <path class="gap" d="M7 24.6 H20 A3 3 0 0 1 23 27.6 V30.2 A3 3 0 0 1 20 33.2 H7 A3 3 0 0 1 4 30.2 V27.6 A3 3 0 0 1 7 24.6 Z"/>
    <path d="M7 24.6 H20 A3 3 0 0 1 23 27.6 V30.2 A3 3 0 0 1 20 33.2 H7 A3 3 0 0 1 4 30.2 V27.6 A3 3 0 0 1 7 24.6 Z"/>
    </g>
    <g data-part="right">
    <path class="gap" d="M28 34 H41 A3 3 0 0 1 44 37 V39.6 A3 3 0 0 1 41 42.6 H28 A3 3 0 0 1 25 39.6 V37 A3 3 0 0 1 28 34 Z"/>
    <path d="M28 34 H41 A3 3 0 0 1 44 37 V39.6 A3 3 0 0 1 41 42.6 H28 A3 3 0 0 1 25 39.6 V37 A3 3 0 0 1 28 34 Z"/>
    <path class="gap" d="M28 24.6 H41 A3 3 0 0 1 44 27.6 V30.2 A3 3 0 0 1 41 33.2 H28 A3 3 0 0 1 25 30.2 V27.6 A3 3 0 0 1 28 24.6 Z"/>
    <path d="M28 24.6 H41 A3 3 0 0 1 44 27.6 V30.2 A3 3 0 0 1 41 33.2 H28 A3 3 0 0 1 25 30.2 V27.6 A3 3 0 0 1 28 24.6 Z"/>
    <path class="gap" d="M28 15.2 H41 A3 3 0 0 1 44 18.2 V20.8 A3 3 0 0 1 41 23.8 H28 A3 3 0 0 1 25 20.8 V18.2 A3 3 0 0 1 28 15.2 Z"/>
    <path d="M28 15.2 H41 A3 3 0 0 1 44 18.2 V20.8 A3 3 0 0 1 41 23.8 H28 A3 3 0 0 1 25 20.8 V18.2 A3 3 0 0 1 28 15.2 Z"/>
    <path class="gap" d="M28 5.8 H41 A3 3 0 0 1 44 8.8 V11.4 A3 3 0 0 1 41 14.4 H28 A3 3 0 0 1 25 11.4 V8.8 A3 3 0 0 1 28 5.8 Z"/>
    <path d="M28 5.8 H41 A3 3 0 0 1 44 8.8 V11.4 A3 3 0 0 1 41 14.4 H28 A3 3 0 0 1 25 11.4 V8.8 A3 3 0 0 1 28 5.8 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z"/>
    <path d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z"/>
    <path class="ko" d="M30.97 31.93 A5.35 5.35 0 0 1 40.69 32.95 L38.31 33.72 A2.85 2.85 0 0 0 33.13 33.18 Z"/>
    <path class="ko" d="M40.23 37.27 A5.35 5.35 0 0 1 30.51 36.25 L32.89 35.48 A2.85 2.85 0 0 0 38.07 36.02 Z"/>
    <path class="ko" d="M36.75 34.18 L42.15 32.21 L39.4 36.14 Z"/>
    <path class="ko" d="M34.45 35.02 L29.05 36.99 L31.8 33.06 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="left">
    <path class="s a2" d="M7 34 H20 A3 3 0 0 1 23 37 V39.6 A3 3 0 0 1 20 42.6 H7 A3 3 0 0 1 4 39.6 V37 A3 3 0 0 1 7 34 Z"/>
    <path class="s a2" d="M7 24.6 H20 A3 3 0 0 1 23 27.6 V30.2 A3 3 0 0 1 20 33.2 H7 A3 3 0 0 1 4 30.2 V27.6 A3 3 0 0 1 7 24.6 Z"/>
    </g>
    <g data-part="right">
    <path class="s" d="M28 34 H41 A3 3 0 0 1 44 37 V39.6 A3 3 0 0 1 41 42.6 H28 A3 3 0 0 1 25 39.6 V37 A3 3 0 0 1 28 34 Z"/>
    <path class="s" d="M28 24.6 H41 A3 3 0 0 1 44 27.6 V30.2 A3 3 0 0 1 41 33.2 H28 A3 3 0 0 1 25 30.2 V27.6 A3 3 0 0 1 28 24.6 Z"/>
    <path class="s" d="M28 15.2 H41 A3 3 0 0 1 44 18.2 V20.8 A3 3 0 0 1 41 23.8 H28 A3 3 0 0 1 25 20.8 V18.2 A3 3 0 0 1 28 15.2 Z"/>
    <path class="s" d="M28 5.8 H41 A3 3 0 0 1 44 8.8 V11.4 A3 3 0 0 1 41 14.4 H28 A3 3 0 0 1 25 11.4 V8.8 A3 3 0 0 1 28 5.8 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.9"/>
    <path d="M31.75 33.2 A4.1 4.1 0 0 1 39.69 34.89 M39.45 36 A4.1 4.1 0 0 1 31.51 34.31 M41.63 32.17 L39.69 34.89 L37.35 33.59 M29.57 37.03 L31.51 34.31 L33.85 35.61"/>
    </g>`,
  pen: { 0: [27.2, 6.2], 1: [5, 6.2] },
  parts: { base: null, left: "base", right: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, -2], hold: 50, sfx: "coin", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 760, sfx: "loop", delay: 150 },
  ],
};
