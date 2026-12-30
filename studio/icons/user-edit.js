// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "user-edit", label: "User edit", group: "Users", story: "Head turns, pencil scribbles", color: "#12B5CB", accent: "#FF8F4A",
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
    <path class="sh" d="M29.33 41.67 L29.75 36.44 L39.23 26.96 Q40.78 25.41 42.34 26.96 L44.04 28.66 Q45.59 30.22 44.04 31.77 L34.56 41.25 Z" fill="#c16f43" transform="translate(0 1.1)"/>
    <path d="M29.33 41.67 L29.75 36.44 L39.23 26.96 Q40.78 25.41 42.34 26.96 L44.04 28.66 Q45.59 30.22 44.04 31.77 L34.56 41.25 Z" fill="#FF8F4A"/>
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
    <path class="gap" d="M29.33 41.67 L29.75 36.44 L39.23 26.96 Q40.78 25.41 42.34 26.96 L44.04 28.66 Q45.59 30.22 44.04 31.77 L34.56 41.25 Z"/>
    <path d="M29.33 41.67 L29.75 36.44 L39.23 26.96 Q40.78 25.41 42.34 26.96 L44.04 28.66 Q45.59 30.22 44.04 31.77 L34.56 41.25 Z"/>
    <path class="ko" d="M36.75 29.72 A.9 .9 0 0 1 38.03 28.44 L42.56 32.97 A.9 .9 0 0 1 41.28 34.25 Z"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M29.33 41.67 L29.75 36.44 L39.23 26.96 Q40.78 25.41 42.34 26.96 L44.04 28.66 Q45.59 30.22 44.04 31.77 L34.56 41.25 Z"/>
    <path class="dt" d="M29.75 36.44 L34.56 41.25"/>
    </g>`,
  pen: { 0: [32.6, 6.3], 1: [29, 6.2] },
  parts: { body: null, head: null, mark: null },
  motion: [
    { verb: "ring", part: "head", pivot: [21, 24], amp: 9, cycles: 1, tone: "none", sfx: "rustle" },
    { verb: "ring", part: "mark", pivot: [42.4, 28.6], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150 },
  ],
};
