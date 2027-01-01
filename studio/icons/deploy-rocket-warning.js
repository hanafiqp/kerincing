// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "deploy-rocket-warning", label: "Deploy rocket warning", group: "Tool actions", story: "Rocket lifts, warning wobbles", color: "#FF6B5B", accent: "#FFC83D", accent2: "#FFB020",
  body: "metal", size: 4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g transform="rotate(45 24 24)">
    <g data-part="rocket">
    <g data-part="flame">
    <path d="M17.5 31 H30.5 C31.5 37.5 28.5 43 24 48 C19.5 43 16.5 37.5 17.5 31 Z" fill="#FFB020"/>
    <path class="dt" d="M21 33 H27 C27.6 37 26 40 24 42.5 C22 40 20.4 37 21 33 Z" fill="#FFE9A8"/>
    </g>
    <path d="M14 18 L6.6 25.6 A3 3 0 0 0 5.7 27.8 V36 A1.8 1.8 0 0 0 8.8 37.2 L14 32.5 H34 L39.2 37.2 A1.8 1.8 0 0 0 42.3 36 V27.8 A3 3 0 0 0 41.4 25.6 L34 18 Z" fill="#D98A00"/>
    <path class="sh" d="M22.2 -1.2 A2.6 2.6 0 0 1 25.8 -1.2 C32 5 35 12.5 35 20 V30 A3 3 0 0 1 32 33 H16 A3 3 0 0 1 13 30 V20 C13 12.5 16 5 22.2 -1.2 Z" fill="#D4483A" transform="translate(0 1)"/>
    <path d="M22.2 -1.2 A2.6 2.6 0 0 1 25.8 -1.2 C32 5 35 12.5 35 20 V30 A3 3 0 0 1 32 33 H16 A3 3 0 0 1 13 30 V20 C13 12.5 16 5 22.2 -1.2 Z" fill="#FF6B5B"/>
    <circle cx="24" cy="15.5" r="5" fill="#FFF8E8"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FFC83D"/>
    <path d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 35.3 A1.45 1.45 0 0 1 34.15 35.3 Z" fill="#fff"/>
    <path d="M33.92 38.6 A1.68 1.68 0 1 0 37.28 38.6 A1.68 1.68 0 1 0 33.92 38.6 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g transform="rotate(45 24 24)">
    <g data-part="rocket">
    <path data-part="flame" d="M17.5 31 H30.5 C31.5 37.5 28.5 43 24 48 C19.5 43 16.5 37.5 17.5 31 Z"/>
    <path class="gap" d="M14 18 L6.6 25.6 A3 3 0 0 0 5.7 27.8 V36 A1.8 1.8 0 0 0 8.8 37.2 L14 32.5 H34 L39.2 37.2 A1.8 1.8 0 0 0 42.3 36 V27.8 A3 3 0 0 0 41.4 25.6 L34 18 Z"/>
    <path d="M14 18 L6.6 25.6 A3 3 0 0 0 5.7 27.8 V36 A1.8 1.8 0 0 0 8.8 37.2 L14 32.5 H34 L39.2 37.2 A1.8 1.8 0 0 0 42.3 36 V27.8 A3 3 0 0 0 41.4 25.6 L34 18 Z"/>
    <path class="gap" d="M22.2 -1.2 A2.6 2.6 0 0 1 25.8 -1.2 C32 5 35 12.5 35 20 V30 A3 3 0 0 1 32 33 H16 A3 3 0 0 1 13 30 V20 C13 12.5 16 5 22.2 -1.2 Z"/>
    <path d="M22.2 -1.2 A2.6 2.6 0 0 1 25.8 -1.2 C32 5 35 12.5 35 20 V30 A3 3 0 0 1 32 33 H16 A3 3 0 0 1 13 30 V20 C13 12.5 16 5 22.2 -1.2 Z"/>
    <circle class="ko" cx="24" cy="15.5" r="5"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 35.3 A1.45 1.45 0 0 1 34.15 35.3 Z"/>
    <path class="ko" d="M33.92 38.6 A1.68 1.68 0 1 0 37.28 38.6 A1.68 1.68 0 1 0 33.92 38.6 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g transform="rotate(45 24 24)">
    <g data-part="rocket">
    <path data-part="flame" class="s a2" d="M17.5 31 H30.5 C31.5 37.5 28.5 43 24 48 C19.5 43 16.5 37.5 17.5 31 Z"/>
    <path class="s a2" d="M14 18 L6.6 25.6 A3 3 0 0 0 5.7 27.8 V36 A1.8 1.8 0 0 0 8.8 37.2 L14 32.5 H34 L39.2 37.2 A1.8 1.8 0 0 0 42.3 36 V27.8 A3 3 0 0 0 41.4 25.6 L34 18 Z"/>
    <path class="s" d="M22.2 -1.2 A2.6 2.6 0 0 1 25.8 -1.2 C32 5 35 12.5 35 20 V30 A3 3 0 0 1 32 33 H16 A3 3 0 0 1 13 30 V20 C13 12.5 16 5 22.2 -1.2 Z"/>
    <circle class="s lt" cx="24" cy="15.5" r="5"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M35.6 30.4 L35.6 35.3"/>
    <circle class="dot" cx="35.6" cy="38.6" r="1.4"/>
    </g>`,
  pen: { 1: [11.6, 7.2], 2: [5.6, 6.8] },
  parts: { base: null, rocket: "base", flame: "rocket", mark: null },
  motion: [
    { verb: "slide", by: [0, -3], hold: 50, sfx: "jet", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150 },
  ],
};
