// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "image-sync", label: "Image sync", group: "Photo & film actions", story: "Sun hops, arrows turn", color: "#3F9BFF", accent: "#16C1C8",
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
    <path class="sh" d="M26.9 34.4 A8.9 8.9 0 1 0 44.7 34.4 A8.9 8.9 0 1 0 26.9 34.4 Z" fill="#1494a0" transform="translate(0 1.1)"/>
    <path d="M26.9 34.4 A8.9 8.9 0 1 0 44.7 34.4 A8.9 8.9 0 1 0 26.9 34.4 Z" fill="#16C1C8"/>
    <path d="M31.28 31.79 A5.22 5.22 0 0 1 40.77 32.79 L38.63 33.48 A2.97 2.97 0 0 0 33.22 32.91 Z" fill="#fff"/>
    <path d="M40.32 37.01 A5.22 5.22 0 0 1 30.83 36.01 L32.97 35.32 A2.97 2.97 0 0 0 38.38 35.89 Z" fill="#fff"/>
    <path d="M36.95 33.98 L42.35 32.01 L39.6 35.94 Z" fill="#fff"/>
    <path d="M34.65 34.82 L29.25 36.79 L32 32.86 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.4 A8.9 8.9 0 1 0 44.7 34.4 A8.9 8.9 0 1 0 26.9 34.4 Z"/>
    <path d="M26.9 34.4 A8.9 8.9 0 1 0 44.7 34.4 A8.9 8.9 0 1 0 26.9 34.4 Z"/>
    <path class="ko" d="M31.17 31.72 A5.35 5.35 0 0 1 40.89 32.75 L38.51 33.52 A2.85 2.85 0 0 0 33.33 32.98 Z"/>
    <path class="ko" d="M40.43 37.07 A5.35 5.35 0 0 1 30.71 36.05 L33.09 35.28 A2.85 2.85 0 0 0 38.27 35.82 Z"/>
    <path class="ko" d="M36.95 33.98 L42.35 32.01 L39.6 35.94 Z"/>
    <path class="ko" d="M34.65 34.82 L29.25 36.79 L32 32.86 Z"/>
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
    <circle class="s ac" cx="35.8" cy="34.4" r="8.9"/>
    <path d="M31.95 33 A4.1 4.1 0 0 1 39.89 34.69 M39.65 35.8 A4.1 4.1 0 0 1 31.71 34.11 M41.83 31.97 L39.89 34.69 L37.55 33.39 M29.77 36.83 L31.71 34.11 L34.05 35.41"/>
    </g>`,
  pen: { 0: [34.4, 7.4] },
  parts: { frame: null, sun: null, mark: null },
  motion: [
    { verb: "slide", part: "sun", by: [14, 0], hold: 100, sfx: "shutter" },
    { verb: "spin", part: "mark", pivot: [35.8, 34.4], turns: 1, duration: 760, sfx: "loop", delay: 150 },
  ],
};
