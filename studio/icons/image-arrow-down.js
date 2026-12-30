// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "image-arrow-down", label: "Image arrow down", group: "Basic documents", story: "Sun hops, arrow darts", color: "#3F9BFF", accent: "#FF8F4A",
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
    <path class="sh" d="M27.1 34.4 A8.7 8.7 0 1 0 44.5 34.4 A8.7 8.7 0 1 0 27.1 34.4 Z" fill="#c16f43" transform="translate(0 1.1)"/>
    <path d="M27.1 34.4 A8.7 8.7 0 1 0 44.5 34.4 A8.7 8.7 0 1 0 27.1 34.4 Z" fill="#FF8F4A"/>
    <path d="M35.8 30.3 Q34.35 30.3 34.35 31.75 L34.35 36.65 Q34.35 38.1 35.8 38.1 L35.8 38.1 Q37.25 38.1 37.25 36.65 L37.25 31.75 Q37.25 30.3 35.8 30.3 Z" fill="#fff"/>
    <path d="M39.3 34.8 Q38.27 33.77 37.25 34.8 L36.37 35.68 Q35.8 36.25 35.23 35.68 L34.35 34.8 Q33.33 33.77 32.3 34.8 L32.3 34.8 Q31.27 35.83 32.3 36.85 L35.23 39.78 Q35.8 40.35 36.37 39.78 L39.3 36.85 Q40.33 35.83 39.3 34.8 Z" fill="#fff"/>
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
    <path class="ko" d="M35.8 30.3 Q34.35 30.3 34.35 31.75 L34.35 36.65 Q34.35 38.1 35.8 38.1 L35.8 38.1 Q37.25 38.1 37.25 36.65 L37.25 31.75 Q37.25 30.3 35.8 30.3 Z"/>
    <path class="ko" d="M39.3 34.8 Q38.27 33.77 37.25 34.8 L36.37 35.68 Q35.8 36.25 35.23 35.68 L34.35 34.8 Q33.33 33.77 32.3 34.8 L32.3 34.8 Q31.27 35.83 32.3 36.85 L35.23 39.78 Q35.8 40.35 36.37 39.78 L39.3 36.85 Q40.33 35.83 39.3 34.8 Z"/>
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
    <path d="M35.8 30.3 L35.8 38.1 M39.3 34.8 L35.8 38.3 L32.3 34.8"/>
    </g>`,
  pen: { 0: [34.4, 7.4] },
  parts: { frame: null, sun: null, mark: null },
  motion: [
    { verb: "slide", part: "sun", by: [14, 0], hold: 100, sfx: "shutter" },
    { part: "mark", verb: "slide", by: [0, 3.4], hold: 70, sfx: "fall", delay: 150 },
  ],
};
