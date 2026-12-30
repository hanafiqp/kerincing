// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "file-clock", label: "File clock", group: "File actions", story: "Page lifts, hands tick", color: "#4D8BF5", accent: "#B98CFF",
  body: "paper", size: 0.9,
  glass: { front: ["mark"], back: ["page"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z" fill="#3d6cc2" transform="translate(0 1.6)"/>
    <path d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z" fill="#4D8BF5"/>
    <path d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z" fill="#d8e5fd"/>
    <g data-part="mark">
    <path class="sh" d="M25.8 34.6 A9 9 0 1 0 43.8 34.6 A9 9 0 1 0 25.8 34.6 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M25.8 34.6 A9 9 0 1 0 43.8 34.6 A9 9 0 1 0 25.8 34.6 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M35.9 34.6 A1.1 1.1 0 0 1 33.7 34.6 L33.7 29.92 A1.1 1.1 0 0 1 35.9 29.92 Z" fill="#fff"/>
    <path d="M34.29 35.57 A1.1 1.1 0 0 1 35.31 33.63 L38.73 35.43 A1.1 1.1 0 0 1 37.71 37.37 Z" fill="#fff"/>
    </g>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="ko" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <path class="gap" d="M25.8 34.6 A9 9 0 1 0 43.8 34.6 A9 9 0 1 0 25.8 34.6 Z"/>
    <path d="M25.8 34.6 A9 9 0 1 0 43.8 34.6 A9 9 0 1 0 25.8 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.1 34.6 A1.3 1.3 0 0 1 33.5 34.6 L33.5 29.92 A1.3 1.3 0 0 1 36.1 29.92 Z"/>
    <path class="ko" d="M34.19 35.75 A1.3 1.3 0 0 1 35.41 33.45 L38.83 35.25 A1.3 1.3 0 0 1 37.61 37.55 Z"/>
    </g>
    </g>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="s lt" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <circle class="s ac" cx="34.8" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M34.8 29.92 V34.6 L38.22 36.4"/>
    </g>
    </g>
    </g>`,
  pen: { 0: [0.8, 7.4] },
  parts: { page: null, mark: "page", hands: "mark" },
  motion: [
    { verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle" },
    { verb: "spin", part: "hands", pivot: [34.8, 34.6], style: "tick", step: 90, steps: 4, delay: 150 },
  ],
};
