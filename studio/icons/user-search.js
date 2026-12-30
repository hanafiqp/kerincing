// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "user-search", label: "User search", group: "Users", story: "Head turns, lens looks round", color: "#12B5CB", accent: "#FFC83D",
  body: "creature", size: 0.8,
  glass: { front: ["mark"], back: ["body", "head"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z" fill="#118ba3" transform="translate(0 1.6)"/>
    <path d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z" fill="#12B5CB"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z" fill="#118ba3" transform="translate(0 1.6)"/>
    <path d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z" fill="#12B5CB"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M38.94 39.97 A2 2 0 0 1 41.77 37.14 L45.01 40.39 A2 2 0 0 1 42.19 43.21 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M38.94 39.97 A2 2 0 0 1 41.77 37.14 L45.01 40.39 A2 2 0 0 1 42.19 43.21 Z" fill="#FFC83D"/>
    <path class="sh" d="M28.2 33 A6.6 6.6 0 1 0 41.4 33 A6.6 6.6 0 1 0 28.2 33 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M28.2 33 A6.6 6.6 0 1 0 41.4 33 A6.6 6.6 0 1 0 28.2 33 Z" fill="#FFC83D"/>
    <path d="M30.97 33 A3.83 3.83 0 1 0 38.63 33 A3.83 3.83 0 1 0 30.97 33 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="body">
    <path class="gap" d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z"/>
    <path d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z"/>
    <path d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M38.94 39.97 A2 2 0 0 1 41.77 37.14 L45.01 40.39 A2 2 0 0 1 42.19 43.21 Z"/>
    <path class="gap" d="M28.2 33 A6.6 6.6 0 1 0 41.4 33 A6.6 6.6 0 1 0 28.2 33 Z"/>
    <path d="M38.94 39.97 A2 2 0 0 1 41.77 37.14 L45.01 40.39 A2 2 0 0 1 42.19 43.21 Z"/>
    <path d="M28.2 33 A6.6 6.6 0 1 0 41.4 33 A6.6 6.6 0 1 0 28.2 33 Z"/>
    <path class="ko" d="M31.17 33 A3.63 3.63 0 1 0 38.43 33 A3.63 3.63 0 1 0 31.17 33 Z"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.94 39.97 A2 2 0 0 1 41.77 37.14 L45.01 40.39 A2 2 0 0 1 42.19 43.21 Z"/>
    <circle class="s lt" cx="34.8" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: [26.6, 6.3], 1: [29, 6.2], 2: "M40 38.2 L43.95 42.15" },
  parts: { body: null, head: null, mark: null },
  motion: [
    { verb: "ring", part: "head", pivot: [21, 24], amp: 9, cycles: 1, tone: "none", sfx: "rustle" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
