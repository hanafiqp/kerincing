// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "image-search", label: "Image search", group: "Basic documents", story: "Sun hops, lens looks round", color: "#3F9BFF", accent: "#FFC83D",
  body: "paper", size: 0.9,
  glass: { front: ["mark"], back: ["frame", "sun"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 6 H35 A6 6 0 0 1 41 12 V32 A6 6 0 0 1 35 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M10 6 H35 A6 6 0 0 1 41 12 V32 A6 6 0 0 1 35 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z" fill="#3F9BFF"/>
    <path d="M8.8 30.8 L15.4 21.8 Q17 20 18.8 21.6 L23.4 26 L27 22.2 Q28.6 20.6 30.2 22.2 L36 28.6 V30 A2.8 2.8 0 0 1 33.2 32.8 H10.8 Q7.6 32.8 8.8 30.8 Z" fill="#d5e9ff"/>
    </g>
    <g data-part="sun">
    <path d="M10 14.4 A3.4 3.4 0 1 0 16.8 14.4 A3.4 3.4 0 1 0 10 14.4 Z" fill="#FFE08A"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M38.34 39.77 A2 2 0 0 1 41.17 36.94 L44.41 40.19 A2 2 0 0 1 41.59 43.01 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M38.34 39.77 A2 2 0 0 1 41.17 36.94 L44.41 40.19 A2 2 0 0 1 41.59 43.01 Z" fill="#FFC83D"/>
    <path class="sh" d="M27.6 32.8 A6.6 6.6 0 1 0 40.8 32.8 A6.6 6.6 0 1 0 27.6 32.8 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M27.6 32.8 A6.6 6.6 0 1 0 40.8 32.8 A6.6 6.6 0 1 0 27.6 32.8 Z" fill="#FFC83D"/>
    <path d="M30.37 32.8 A3.83 3.83 0 1 0 38.03 32.8 A3.83 3.83 0 1 0 30.37 32.8 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 6 H35 A6 6 0 0 1 41 12 V32 A6 6 0 0 1 35 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z"/>
    <path d="M10 6 H35 A6 6 0 0 1 41 12 V32 A6 6 0 0 1 35 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z"/>
    <path class="ko" d="M8.8 30.8 L15.4 21.8 Q17 20 18.8 21.6 L23.4 26 L27 22.2 Q28.6 20.6 30.2 22.2 L36 28.6 V30 A2.8 2.8 0 0 1 33.2 32.8 H10.8 Q7.6 32.8 8.8 30.8 Z"/>
    </g>
    <g data-part="sun">
    <path class="ko" d="M10 14.4 A3.4 3.4 0 1 0 16.8 14.4 A3.4 3.4 0 1 0 10 14.4 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M38.34 39.77 A2 2 0 0 1 41.17 36.94 L44.41 40.19 A2 2 0 0 1 41.59 43.01 Z"/>
    <path class="gap" d="M27.6 32.8 A6.6 6.6 0 1 0 40.8 32.8 A6.6 6.6 0 1 0 27.6 32.8 Z"/>
    <path d="M38.34 39.77 A2 2 0 0 1 41.17 36.94 L44.41 40.19 A2 2 0 0 1 41.59 43.01 Z"/>
    <path d="M27.6 32.8 A6.6 6.6 0 1 0 40.8 32.8 A6.6 6.6 0 1 0 27.6 32.8 Z"/>
    <path class="ko" d="M30.57 32.8 A3.63 3.63 0 1 0 37.83 32.8 A3.63 3.63 0 1 0 30.57 32.8 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 6 H35 A6 6 0 0 1 41 12 V32 A6 6 0 0 1 35 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z"/>
    <path class="s lt" d="M8.8 30.8 L15.4 21.8 Q17 20 18.8 21.6 L23.4 26 L27 22.2 Q28.6 20.6 30.2 22.2 L36 28.6 V30 A2.8 2.8 0 0 1 33.2 32.8 H10.8 Q7.6 32.8 8.8 30.8 Z"/>
    </g>
    <g data-part="sun">
    <path class="s lt" d="M10 14.4 A3.4 3.4 0 1 0 16.8 14.4 A3.4 3.4 0 1 0 10 14.4 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.34 39.77 A2 2 0 0 1 41.17 36.94 L44.41 40.19 A2 2 0 0 1 41.59 43.01 Z"/>
    <circle class="s lt" cx="34.2" cy="32.8" r="6.6"/>
    </g>`,
  pen: { 0: [36.2, 7.4], 3: "M39.4 38 L43.35 41.95" },
  parts: { frame: null, sun: null, mark: null },
  motion: [
    { verb: "slide", part: "sun", by: [14, 0], hold: 100, sfx: "shutter" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
