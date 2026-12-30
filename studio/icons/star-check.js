// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "star-check", label: "Star check", group: "Interface", story: "Star twinkles, check lands", color: "#FFB931", accent: "#2FC274",
  body: "glass", size: 0.6,
  glass: { front: ["mark"], back: ["star"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="star">
    <path class="sh" d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z" fill="#c18e31" transform="translate(0 1.6)"/>
    <path d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z" fill="#FFB931"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.1 35 A8.7 8.7 0 1 0 44.5 35 A8.7 8.7 0 1 0 27.1 35 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M27.1 35 A8.7 8.7 0 1 0 44.5 35 A8.7 8.7 0 1 0 27.1 35 Z" fill="#2FC274"/>
    <path d="M30.87 36.33 A1.45 1.45 0 0 1 32.93 34.27 L35.53 36.87 A1.45 1.45 0 0 1 33.47 38.93 Z" fill="#fff"/>
    <path d="M35.57 38.88 A1.45 1.45 0 0 1 33.43 36.92 L38.63 31.22 A1.45 1.45 0 0 1 40.77 33.18 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="star">
    <path class="gap" d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z"/>
    <path d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.1 35 A8.7 8.7 0 1 0 44.5 35 A8.7 8.7 0 1 0 27.1 35 Z"/>
    <path d="M27.1 35 A8.7 8.7 0 1 0 44.5 35 A8.7 8.7 0 1 0 27.1 35 Z"/>
    <path class="ko" d="M30.87 36.33 A1.45 1.45 0 0 1 32.93 34.27 L35.53 36.87 A1.45 1.45 0 0 1 33.47 38.93 Z"/>
    <path class="ko" d="M35.57 38.88 A1.45 1.45 0 0 1 33.43 36.92 L38.63 31.22 A1.45 1.45 0 0 1 40.77 33.18 Z"/>
    </g>`,
  line: `
    <g data-part="star">
    <path class="s" d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.8" cy="35" r="8.7"/>
    <path d="M31.9 35.3 L34.5 37.9 L39.7 32.2"/>
    </g>`,
  pen: { 0: [17, 7.4] },
  parts: { star: null, mark: null },
  motion: [
    { verb: "ring", part: "star", pivot: [24, 25.6], amp: 10, cycles: 2, tone: "none", sfx: "sparkle" },
    { verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150 },
  ],
};
