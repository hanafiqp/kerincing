// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "star-off", label: "Star off", group: "Interface", story: "Star twinkles, line strikes it out", color: "#FFB931", accent: "#FF5263",
  body: "glass", size: 0.6,
  glass: { front: ["mark"], back: ["star"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="star">
    <path class="sh" d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z" fill="#c18e31" transform="translate(0 1.6)"/>
    <path d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z" fill="#FFB931"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="star">
    <path class="gap" d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z"/>
    <path d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  line: `
    <g data-part="star">
    <path class="s" d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  pen: { 0: [17, 7.4], 1: "M6.45 5.42 L41.55 42.58" },
  parts: { star: null, mark: null },
  motion: [
    { verb: "ring", part: "star", pivot: [24, 25.6], amp: 10, cycles: 2, tone: "none", sfx: "sparkle" },
    { verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150 },
  ],
};
