// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "file-music", label: "File music", group: "File actions", story: "Page lifts, note dances", color: "#4D8BF5",
  body: "paper", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M13 4 H28.6 L38 13.4 V40.6 A3.4 3.4 0 0 1 34.6 44 H13 A3.4 3.4 0 0 1 9.6 40.6 V7.4 A3.4 3.4 0 0 1 13 4 Z" fill="#3d6cc2" transform="translate(0 1.6)"/>
    <path d="M13 4 H28.6 L38 13.4 V40.6 A3.4 3.4 0 0 1 34.6 44 H13 A3.4 3.4 0 0 1 9.6 40.6 V7.4 A3.4 3.4 0 0 1 13 4 Z" fill="#4D8BF5"/>
    <path d="M28.6 4 V10.6 A2.8 2.8 0 0 0 31.4 13.4 H38 Z" fill="#d8e5fd"/>
    <g data-part="mark">
    <path d="M19.6 33.56 V20.4 L33.04 18.44 V31.6 H29.4 V23.76 L22.96 24.88 V33.56 Z" fill="#d8e5fd"/>
    <path d="M14.56 33.56 A3.64 3.64 0 1 0 21.84 33.56 A3.64 3.64 0 1 0 14.56 33.56 Z" fill="#d8e5fd"/>
    <path d="M25.76 31.6 A3.64 3.64 0 1 0 33.04 31.6 A3.64 3.64 0 1 0 25.76 31.6 Z" fill="#d8e5fd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path d="M13 4 H28.6 L38 13.4 V40.6 A3.4 3.4 0 0 1 34.6 44 H13 A3.4 3.4 0 0 1 9.6 40.6 V7.4 A3.4 3.4 0 0 1 13 4 Z"/>
    <path class="ko" d="M28.6 4 V10.6 A2.8 2.8 0 0 0 31.4 13.4 H38 Z"/>
    <g data-part="mark">
    <path class="ko" d="M19.6 33.56 V20.4 L33.04 18.44 V31.6 H29.4 V23.76 L22.96 24.88 V33.56 Z"/>
    <path class="ko" d="M14.56 33.56 A3.64 3.64 0 1 0 21.84 33.56 A3.64 3.64 0 1 0 14.56 33.56 Z"/>
    <path class="ko" d="M25.76 31.6 A3.64 3.64 0 1 0 33.04 31.6 A3.64 3.64 0 1 0 25.76 31.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M13 4 H28.6 L38 13.4 V40.6 A3.4 3.4 0 0 1 34.6 44 H13 A3.4 3.4 0 0 1 9.6 40.6 V7.4 A3.4 3.4 0 0 1 13 4 Z"/>
    <path class="s lt" d="M28.6 4 V10.6 A2.8 2.8 0 0 0 31.4 13.4 H38 Z"/>
    <g data-part="mark">
    <path d="M21.28 33.56 V21.8 L32.48 19.84 V31.6"/>
    <path class="s lt" d="M14.56 33.56 A3.64 3.64 0 1 0 21.84 33.56 A3.64 3.64 0 1 0 14.56 33.56 Z"/>
    <path class="s lt" d="M25.76 31.6 A3.64 3.64 0 1 0 33.04 31.6 A3.64 3.64 0 1 0 25.76 31.6 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { page: null, mark: "page" },
  motion: [
    { verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle" },
    { verb: "ring", part: "mark", pivot: [23.8, 35.8], amp: 14, cycles: 3, tone: "none", sfx: "music", delay: 150 },
  ],
};
