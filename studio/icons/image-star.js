// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "image-star", label: "Image star", group: "Photo & film actions", story: "Sun hops, star twirls", color: "#3F9BFF", accent: "#FFC83D",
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
    <path class="sh" d="M35.8 24.6 L38.86 30.79 L45.69 31.79 L40.75 36.61 L41.91 43.41 L35.8 40.2 L29.69 43.41 L30.85 36.61 L25.91 31.79 L32.74 30.79 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M35.8 24.6 L38.86 30.79 L45.69 31.79 L40.75 36.61 L41.91 43.41 L35.8 40.2 L29.69 43.41 L30.85 36.61 L25.91 31.79 L32.74 30.79 Z" fill="#FFC83D"/>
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
    <path class="gap" d="M35.8 24.6 L38.86 30.79 L45.69 31.79 L40.75 36.61 L41.91 43.41 L35.8 40.2 L29.69 43.41 L30.85 36.61 L25.91 31.79 L32.74 30.79 Z"/>
    <path d="M35.8 24.6 L38.86 30.79 L45.69 31.79 L40.75 36.61 L41.91 43.41 L35.8 40.2 L29.69 43.41 L30.85 36.61 L25.91 31.79 L32.74 30.79 Z"/>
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
    <path class="s ac" d="M35.8 24.6 L38.86 30.79 L45.69 31.79 L40.75 36.61 L41.91 43.41 L35.8 40.2 L29.69 43.41 L30.85 36.61 L25.91 31.79 L32.74 30.79 Z"/>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { frame: null, sun: null, mark: null },
  motion: [
    { verb: "slide", part: "sun", by: [14, 0], hold: 100, sfx: "shutter" },
    { verb: "spin", part: "mark", pivot: [35.8, 35], turns: 1, duration: 700, sfx: "sparkle", delay: 150 },
  ],
};
