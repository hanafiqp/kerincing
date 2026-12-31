// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "diamond-search", label: "Diamond search", group: "Everyday actions", story: "Gem glints, lens looks round", color: "#22B8F0", accent: "#FFC83D",
  body: "glass", size: 0.4,
  glass: { front: ["mark"], back: ["gem"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="gem">
    <path class="sh" d="M10.55 8.11 Q12.6 5.4 16 5.4 L32 5.4 Q35.4 5.4 37.45 8.11 L43.35 15.89 Q45.4 18.6 43.21 21.2 L26.19 41.4 Q24 44 21.81 41.4 L4.79 21.2 Q2.6 18.6 4.65 15.89 Z" fill="#1d8dbe" transform="translate(0 1.6)"/>
    <path d="M10.55 8.11 Q12.6 5.4 16 5.4 L32 5.4 Q35.4 5.4 37.45 8.11 L43.35 15.89 Q45.4 18.6 43.21 21.2 L26.19 41.4 Q24 44 21.81 41.4 L4.79 21.2 Q2.6 18.6 4.65 15.89 Z" fill="#22B8F0"/>
    <path d="M3.6 19.2 A.8 .8 0 0 1 3.6 17.6 L44.4 17.6 A.8 .8 0 0 1 44.4 19.2 Z" fill="#fff" opacity=".6"/>
    <path d="M15.64 18.65 A.8 .8 0 0 1 17.16 18.15 L24.76 41.75 A.8 .8 0 0 1 23.24 42.25 Z" fill="#fff" opacity=".6"/>
    <path d="M30.84 18.15 A.8 .8 0 0 1 32.36 18.65 L24.76 42.25 A.8 .8 0 0 1 23.24 41.75 Z" fill="#fff" opacity=".6"/>
    <path d="M17.08 18.82 A.8 .8 0 0 1 15.72 17.98 L23.32 5.58 A.8 .8 0 0 1 24.68 6.42 Z" fill="#fff" opacity=".6"/>
    <path d="M32.28 17.98 A.8 .8 0 0 1 30.92 18.82 L23.32 6.42 A.8 .8 0 0 1 24.68 5.58 Z" fill="#fff" opacity=".6"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#FFC83D"/>
    <path class="sh" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#FFC83D"/>
    <path d="M30.17 33 A3.83 3.83 0 1 0 37.83 33 A3.83 3.83 0 1 0 30.17 33 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="gem">
    <path class="gap" d="M10.55 8.11 Q12.6 5.4 16 5.4 L32 5.4 Q35.4 5.4 37.45 8.11 L43.35 15.89 Q45.4 18.6 43.21 21.2 L26.19 41.4 Q24 44 21.81 41.4 L4.79 21.2 Q2.6 18.6 4.65 15.89 Z"/>
    <path d="M10.55 8.11 Q12.6 5.4 16 5.4 L32 5.4 Q35.4 5.4 37.45 8.11 L43.35 15.89 Q45.4 18.6 43.21 21.2 L26.19 41.4 Q24 44 21.81 41.4 L4.79 21.2 Q2.6 18.6 4.65 15.89 Z"/>
    <path class="ko" d="M3.6 19.35 A.95 .95 0 0 1 3.6 17.45 L44.4 17.45 A.95 .95 0 0 1 44.4 19.35 Z"/>
    <path class="ko" d="M15.5 18.69 A.95 .95 0 0 1 17.3 18.11 L24.9 41.71 A.95 .95 0 0 1 23.1 42.29 Z"/>
    <path class="ko" d="M30.7 18.11 A.95 .95 0 0 1 32.5 18.69 L24.9 42.29 A.95 .95 0 0 1 23.1 41.71 Z"/>
    <path class="ko" d="M17.21 18.9 A.95 .95 0 0 1 15.59 17.9 L23.19 5.5 A.95 .95 0 0 1 24.81 6.5 Z"/>
    <path class="ko" d="M32.41 17.9 A.95 .95 0 0 1 30.79 18.9 L23.19 6.5 A.95 .95 0 0 1 24.81 5.5 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path class="gap" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path class="ko" d="M30.37 33 A3.63 3.63 0 1 0 37.63 33 A3.63 3.63 0 1 0 30.37 33 Z"/>
    </g>`,
  line: `
    <g data-part="gem">
    <path class="s" d="M10.55 8.11 Q12.6 5.4 16 5.4 L32 5.4 Q35.4 5.4 37.45 8.11 L43.35 15.89 Q45.4 18.6 43.21 21.2 L26.19 41.4 Q24 44 21.81 41.4 L4.79 21.2 Q2.6 18.6 4.65 15.89 Z"/>
    <path d="M3.6 18.4 L44.4 18.4 M16.4 18.4 L24 42 M31.6 18.4 L24 42 M16.4 18.4 L24 6 M31.6 18.4 L24 6"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: [29, 7.4], 2: "M39.2 38.2 L43.15 42.15" },
  parts: { gem: null, mark: null },
  motion: [
    { verb: "ring", part: "gem", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "sparkle" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
