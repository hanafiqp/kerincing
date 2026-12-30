// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "star-plus", label: "Star plus", group: "Interface", story: "Star twinkles, plus spins in", color: "#FFB931", accent: "#5B7CFF",
  body: "glass", size: 0.6,
  glass: { front: ["mark"], back: ["star"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="star">
    <path class="sh" d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z" fill="#c18e31" transform="translate(0 1.6)"/>
    <path d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z" fill="#FFB931"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.1 35 A8.7 8.7 0 1 0 44.5 35 A8.7 8.7 0 1 0 27.1 35 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M27.1 35 A8.7 8.7 0 1 0 44.5 35 A8.7 8.7 0 1 0 27.1 35 Z" fill="#5B7CFF"/>
    <path d="M31.9 36.45 A1.45 1.45 0 0 1 31.9 33.55 L39.7 33.55 A1.45 1.45 0 0 1 39.7 36.45 Z" fill="#fff"/>
    <path d="M34.35 31.1 A1.45 1.45 0 0 1 37.25 31.1 L37.25 38.9 A1.45 1.45 0 0 1 34.35 38.9 Z" fill="#fff"/>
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
    <path class="ko" d="M31.9 36.45 A1.45 1.45 0 0 1 31.9 33.55 L39.7 33.55 A1.45 1.45 0 0 1 39.7 36.45 Z"/>
    <path class="ko" d="M34.35 31.1 A1.45 1.45 0 0 1 37.25 31.1 L37.25 38.9 A1.45 1.45 0 0 1 34.35 38.9 Z"/>
    </g>`,
  line: `
    <g data-part="star">
    <path class="s" d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.8" cy="35" r="8.7"/>
    <path d="M31.9 35 L39.7 35 M35.8 31.1 L35.8 38.9"/>
    </g>`,
  pen: { 0: [17, 7.4] },
  parts: { star: null, mark: null },
  motion: [
    { verb: "ring", part: "star", pivot: [24, 25.6], amp: 10, cycles: 2, tone: "none", sfx: "sparkle" },
    { verb: "spin", part: "mark", pivot: [35.8, 35], turns: 1, duration: 520, sfx: "add", delay: 150 },
  ],
};
