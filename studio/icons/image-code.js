// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "image-code", label: "Image code", group: "Photo & film actions", story: "Sun hops, brackets type", color: "#3F9BFF", accent: "#B98CFF",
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
    <path class="sh" d="M27.1 34.4 A8.7 8.7 0 1 0 44.5 34.4 A8.7 8.7 0 1 0 27.1 34.4 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M27.1 34.4 A8.7 8.7 0 1 0 44.5 34.4 A8.7 8.7 0 1 0 27.1 34.4 Z" fill="#B98CFF"/>
    <path d="M32.86 30.49 A1.45 1.45 0 0 1 34.94 32.51 L32.14 35.41 A1.45 1.45 0 0 1 30.06 33.39 Z" fill="#fff"/>
    <path d="M30.06 35.41 A1.45 1.45 0 0 1 32.14 33.39 L34.94 36.29 A1.45 1.45 0 0 1 32.86 38.31 Z" fill="#fff"/>
    <path d="M36.66 32.51 A1.45 1.45 0 0 1 38.74 30.49 L41.54 33.39 A1.45 1.45 0 0 1 39.46 35.41 Z" fill="#fff"/>
    <path d="M39.46 33.39 A1.45 1.45 0 0 1 41.54 35.41 L38.74 38.31 A1.45 1.45 0 0 1 36.66 36.29 Z" fill="#fff"/>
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
    <path class="gap" d="M27.1 34.4 A8.7 8.7 0 1 0 44.5 34.4 A8.7 8.7 0 1 0 27.1 34.4 Z"/>
    <path d="M27.1 34.4 A8.7 8.7 0 1 0 44.5 34.4 A8.7 8.7 0 1 0 27.1 34.4 Z"/>
    <path class="ko" d="M32.86 30.49 A1.45 1.45 0 0 1 34.94 32.51 L32.14 35.41 A1.45 1.45 0 0 1 30.06 33.39 Z"/>
    <path class="ko" d="M30.06 35.41 A1.45 1.45 0 0 1 32.14 33.39 L34.94 36.29 A1.45 1.45 0 0 1 32.86 38.31 Z"/>
    <path class="ko" d="M36.66 32.51 A1.45 1.45 0 0 1 38.74 30.49 L41.54 33.39 A1.45 1.45 0 0 1 39.46 35.41 Z"/>
    <path class="ko" d="M39.46 33.39 A1.45 1.45 0 0 1 41.54 35.41 L38.74 38.31 A1.45 1.45 0 0 1 36.66 36.29 Z"/>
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
    <circle class="s ac" cx="35.8" cy="34.4" r="8.7"/>
    <path d="M33.9 31.5 L31.1 34.4 L33.9 37.3 M37.7 31.5 L40.5 34.4 L37.7 37.3"/>
    </g>`,
  pen: { 0: [34.4, 7.4] },
  parts: { frame: null, sun: null, mark: null },
  motion: [
    { verb: "slide", part: "sun", by: [14, 0], hold: 100, sfx: "shutter" },
    { verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150 },
  ],
};
