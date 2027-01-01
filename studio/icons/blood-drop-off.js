// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "blood-drop-off", label: "Blood drop off", group: "Care actions", story: "Drop falls, line strikes it out", color: "#EF4444", accent: "#FFC83D",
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
    <path class="sh" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#FFC83D"/>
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
    <path class="gap" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="drop">
    <path class="s" d="M24 5 C29 12 37 20 37 29 A13 13 0 0 1 11 29 C11 20 19 12 24 5 Z"/>
    <path class="s lt" d="M22 24.5 H26 V28 H29.5 V32 H26 V35.5 H22 V32 H18.5 V28 H22 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  pen: { 0: [9.8, 6.8], 1: "M24 25.38 L24 34.63 M19.38 30 L28.63 30", 2: "M6.45 5.42 L41.55 42.58" },
  parts: { base: null, drop: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, 2.4], hold: 50, sfx: "drip", part: "base" },
    { verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150 },
  ],
};
