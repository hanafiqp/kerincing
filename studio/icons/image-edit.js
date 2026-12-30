// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "image-edit", label: "Image edit", group: "Basic documents", story: "Sun hops, pencil scribbles", color: "#3F9BFF", accent: "#FF8F4A",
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
    <path class="sh" d="M28.73 41.47 L29.15 36.24 L38.63 26.76 Q40.18 25.21 41.74 26.76 L43.44 28.46 Q44.99 30.02 43.44 31.57 L33.96 41.05 Z" fill="#c16f43" transform="translate(0 1.1)"/>
    <path d="M28.73 41.47 L29.15 36.24 L38.63 26.76 Q40.18 25.21 41.74 26.76 L43.44 28.46 Q44.99 30.02 43.44 31.57 L33.96 41.05 Z" fill="#FF8F4A"/>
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
    <path class="gap" d="M28.73 41.47 L29.15 36.24 L38.63 26.76 Q40.18 25.21 41.74 26.76 L43.44 28.46 Q44.99 30.02 43.44 31.57 L33.96 41.05 Z"/>
    <path d="M28.73 41.47 L29.15 36.24 L38.63 26.76 Q40.18 25.21 41.74 26.76 L43.44 28.46 Q44.99 30.02 43.44 31.57 L33.96 41.05 Z"/>
    <path class="ko" d="M36.15 29.52 A.9 .9 0 0 1 37.43 28.24 L41.96 32.77 A.9 .9 0 0 1 40.68 34.05 Z"/>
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
    <path class="s ac" d="M28.73 41.47 L29.15 36.24 L38.63 26.76 Q40.18 25.21 41.74 26.76 L43.44 28.46 Q44.99 30.02 43.44 31.57 L33.96 41.05 Z"/>
    <path class="dt" d="M29.15 36.24 L33.96 41.05"/>
    </g>`,
  pen: { 0: [33.8, 7.4] },
  parts: { frame: null, sun: null, mark: null },
  motion: [
    { verb: "slide", part: "sun", by: [14, 0], hold: 100, sfx: "shutter" },
    { verb: "ring", part: "mark", pivot: [41.8, 28.4], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150 },
  ],
};
