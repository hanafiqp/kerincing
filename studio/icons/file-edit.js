// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "file-edit", label: "File edit", group: "File actions", story: "Page lifts, pencil scribbles", color: "#4D8BF5", accent: "#FF8F4A",
  body: "paper", size: 0.9,
  glass: { front: ["mark"], back: ["page"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z" fill="#3d6cc2" transform="translate(0 1.6)"/>
    <path d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z" fill="#4D8BF5"/>
    <path d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z" fill="#d8e5fd"/>
    <g data-part="mark">
    <path class="sh" d="M27.73 41.67 L28.15 36.44 L37.63 26.96 Q39.18 25.41 40.74 26.96 L42.44 28.66 Q43.99 30.22 42.44 31.77 L32.96 41.25 Z" fill="#c16f43" transform="translate(0 1.1)"/>
    <path d="M27.73 41.67 L28.15 36.44 L37.63 26.96 Q39.18 25.41 40.74 26.96 L42.44 28.66 Q43.99 30.22 42.44 31.77 L32.96 41.25 Z" fill="#FF8F4A"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="ko" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <path class="gap" d="M27.73 41.67 L28.15 36.44 L37.63 26.96 Q39.18 25.41 40.74 26.96 L42.44 28.66 Q43.99 30.22 42.44 31.77 L32.96 41.25 Z"/>
    <path d="M27.73 41.67 L28.15 36.44 L37.63 26.96 Q39.18 25.41 40.74 26.96 L42.44 28.66 Q43.99 30.22 42.44 31.77 L32.96 41.25 Z"/>
    <path class="ko" d="M35.15 29.72 A.9 .9 0 0 1 36.43 28.44 L40.96 32.97 A.9 .9 0 0 1 39.68 34.25 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="s lt" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <path class="s ac" d="M27.73 41.67 L28.15 36.44 L37.63 26.96 Q39.18 25.41 40.74 26.96 L42.44 28.66 Q43.99 30.22 42.44 31.77 L32.96 41.25 Z"/>
    <path class="dt" d="M28.15 36.44 L32.96 41.25"/>
    </g>
    </g>`,
  pen: { 0: [0.8, 7.4] },
  parts: { page: null, mark: "page" },
  motion: [
    { verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle" },
    { verb: "ring", part: "mark", pivot: [40.8, 28.6], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150 },
  ],
};
