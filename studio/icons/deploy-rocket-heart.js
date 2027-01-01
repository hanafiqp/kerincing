// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "deploy-rocket-heart", label: "Deploy rocket heart", group: "Tool actions", story: "Rocket lifts, heart beats", color: "#FF6B5B", accent: "#FFC83D", accent2: "#FFB020",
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
    <path class="sh" d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z" fill="#FFC83D"/>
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
    <path class="gap" d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z"/>
    <path d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z"/>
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
    <path class="s ac" d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z"/>
    </g>`,
  pen: { 1: [11.6, 7.2], 2: [5.6, 6.8] },
  parts: { base: null, rocket: "base", flame: "rocket", mark: null },
  motion: [
    { verb: "slide", by: [0, -3], hold: 50, sfx: "jet", part: "base" },
    { verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150 },
  ],
};
