// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "prayer-rug", label: "Prayer rug", group: "Faith", story: "Unrolls toward dawn", color: "#8B5CF6", accent: "#FFBE2E",
  body: "cloth", size: 1,
  glass: { front: ["rug"], back: ["fringe"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="fringe">
    <path class="sh" d="M10 2.8 H38 A1 1 0 0 1 39 3.8 V6.8 A1 1 0 0 1 38 7.8 H10 A1 1 0 0 1 9 6.8 V3.8 A1 1 0 0 1 10 2.8 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M10 2.8 H38 A1 1 0 0 1 39 3.8 V6.8 A1 1 0 0 1 38 7.8 H10 A1 1 0 0 1 9 6.8 V3.8 A1 1 0 0 1 10 2.8 Z" fill="#FFBE2E"/>
    <path class="sh" d="M10 40.2 H38 A1 1 0 0 1 39 41.2 V44.2 A1 1 0 0 1 38 45.2 H10 A1 1 0 0 1 9 44.2 V41.2 A1 1 0 0 1 10 40.2 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M10 40.2 H38 A1 1 0 0 1 39 41.2 V44.2 A1 1 0 0 1 38 45.2 H10 A1 1 0 0 1 9 44.2 V41.2 A1 1 0 0 1 10 40.2 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="rug">
    <path class="sh" d="M9.4 6.4 H38.6 A2.4 2.4 0 0 1 41 8.8 V39.2 A2.4 2.4 0 0 1 38.6 41.6 H9.4 A2.4 2.4 0 0 1 7 39.2 V8.8 A2.4 2.4 0 0 1 9.4 6.4 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M9.4 6.4 H38.6 A2.4 2.4 0 0 1 41 8.8 V39.2 A2.4 2.4 0 0 1 38.6 41.6 H9.4 A2.4 2.4 0 0 1 7 39.2 V8.8 A2.4 2.4 0 0 1 9.4 6.4 Z" fill="#8B5CF6"/>
    <path d="M14 36 V22 C14 16 20 15 24 10.4 C28 15 34 16 34 22 V36 Z" fill="#e5dbfd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="fringe">
    <path class="gap" d="M10 2.8 H38 A1 1 0 0 1 39 3.8 V6.8 A1 1 0 0 1 38 7.8 H10 A1 1 0 0 1 9 6.8 V3.8 A1 1 0 0 1 10 2.8 Z"/>
    <path d="M10 2.8 H38 A1 1 0 0 1 39 3.8 V6.8 A1 1 0 0 1 38 7.8 H10 A1 1 0 0 1 9 6.8 V3.8 A1 1 0 0 1 10 2.8 Z"/>
    <path class="gap" d="M10 40.2 H38 A1 1 0 0 1 39 41.2 V44.2 A1 1 0 0 1 38 45.2 H10 A1 1 0 0 1 9 44.2 V41.2 A1 1 0 0 1 10 40.2 Z"/>
    <path d="M10 40.2 H38 A1 1 0 0 1 39 41.2 V44.2 A1 1 0 0 1 38 45.2 H10 A1 1 0 0 1 9 44.2 V41.2 A1 1 0 0 1 10 40.2 Z"/>
    </g>
    <g data-part="rug">
    <path class="gap" d="M9.4 6.4 H38.6 A2.4 2.4 0 0 1 41 8.8 V39.2 A2.4 2.4 0 0 1 38.6 41.6 H9.4 A2.4 2.4 0 0 1 7 39.2 V8.8 A2.4 2.4 0 0 1 9.4 6.4 Z"/>
    <path d="M9.4 6.4 H38.6 A2.4 2.4 0 0 1 41 8.8 V39.2 A2.4 2.4 0 0 1 38.6 41.6 H9.4 A2.4 2.4 0 0 1 7 39.2 V8.8 A2.4 2.4 0 0 1 9.4 6.4 Z"/>
    <path class="ko" d="M14 36 V22 C14 16 20 15 24 10.4 C28 15 34 16 34 22 V36 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="fringe">
    <path class="s ac" d="M10 2.8 H38 A1 1 0 0 1 39 3.8 V6.8 A1 1 0 0 1 38 7.8 H10 A1 1 0 0 1 9 6.8 V3.8 A1 1 0 0 1 10 2.8 Z"/>
    <path class="s ac" d="M10 40.2 H38 A1 1 0 0 1 39 41.2 V44.2 A1 1 0 0 1 38 45.2 H10 A1 1 0 0 1 9 44.2 V41.2 A1 1 0 0 1 10 40.2 Z"/>
    </g>
    <g data-part="rug">
    <path class="s" d="M9.4 6.4 H38.6 A2.4 2.4 0 0 1 41 8.8 V39.2 A2.4 2.4 0 0 1 38.6 41.6 H9.4 A2.4 2.4 0 0 1 7 39.2 V8.8 A2.4 2.4 0 0 1 9.4 6.4 Z"/>
    <path class="s lt" d="M14 36 V22 C14 16 20 15 24 10.4 C28 15 34 16 34 22 V36 Z"/>
    </g>
    </g>`,
  pen: { 0: "M10.3 5.3 L37.7 5.3", 1: "M10.3 42.7 L37.7 42.7", 2: [36.2, 7.4] },
  parts: { all: null, fringe: "all", rug: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -3], hold: 50, sfx: "rustle" },
  ],
};
