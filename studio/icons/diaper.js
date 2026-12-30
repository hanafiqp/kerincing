// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "diaper", label: "Diaper", group: "Baby", story: "Fresh and dry", color: "#16B8C4", accent: "#FFBE2E",
  body: "cloth", size: 0.2,
  glass: { front: ["diaper"], back: ["tabs"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="diaper">
    <path class="sh" d="M4 11 H44 V21 C36 23 31 30 30 39 H18 C17 30 12 23 4 21 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M4 11 H44 V21 C36 23 31 30 30 39 H18 C17 30 12 23 4 21 Z" fill="#16B8C4"/>
    <path d="M24 30.7 C20.77 28.42 17.35 25.76 17.35 22.72 C17.35 18.73 22.29 17.97 24 21.58 C25.71 17.97 30.65 18.73 30.65 22.72 C30.65 25.76 27.23 28.42 24 30.7 Z" fill="#cceff2"/>
    </g>
    <g data-part="tabs">
    <path class="sh" d="M5 9.6 H10 A2 2 0 0 1 12 11.6 V15.6 A2 2 0 0 1 10 17.6 H5 A2 2 0 0 1 3 15.6 V11.6 A2 2 0 0 1 5 9.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M5 9.6 H10 A2 2 0 0 1 12 11.6 V15.6 A2 2 0 0 1 10 17.6 H5 A2 2 0 0 1 3 15.6 V11.6 A2 2 0 0 1 5 9.6 Z" fill="#FFBE2E"/>
    <path class="sh" d="M38 9.6 H43 A2 2 0 0 1 45 11.6 V15.6 A2 2 0 0 1 43 17.6 H38 A2 2 0 0 1 36 15.6 V11.6 A2 2 0 0 1 38 9.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M38 9.6 H43 A2 2 0 0 1 45 11.6 V15.6 A2 2 0 0 1 43 17.6 H38 A2 2 0 0 1 36 15.6 V11.6 A2 2 0 0 1 38 9.6 Z" fill="#FFBE2E"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="diaper">
    <path class="gap" d="M4 11 H44 V21 C36 23 31 30 30 39 H18 C17 30 12 23 4 21 Z"/>
    <path d="M4 11 H44 V21 C36 23 31 30 30 39 H18 C17 30 12 23 4 21 Z"/>
    <path class="ko" d="M24 30.7 C20.77 28.42 17.35 25.76 17.35 22.72 C17.35 18.73 22.29 17.97 24 21.58 C25.71 17.97 30.65 18.73 30.65 22.72 C30.65 25.76 27.23 28.42 24 30.7 Z"/>
    </g>
    <g data-part="tabs">
    <path class="gap" d="M5 9.6 H10 A2 2 0 0 1 12 11.6 V15.6 A2 2 0 0 1 10 17.6 H5 A2 2 0 0 1 3 15.6 V11.6 A2 2 0 0 1 5 9.6 Z"/>
    <path d="M5 9.6 H10 A2 2 0 0 1 12 11.6 V15.6 A2 2 0 0 1 10 17.6 H5 A2 2 0 0 1 3 15.6 V11.6 A2 2 0 0 1 5 9.6 Z"/>
    <path class="gap" d="M38 9.6 H43 A2 2 0 0 1 45 11.6 V15.6 A2 2 0 0 1 43 17.6 H38 A2 2 0 0 1 36 15.6 V11.6 A2 2 0 0 1 38 9.6 Z"/>
    <path d="M38 9.6 H43 A2 2 0 0 1 45 11.6 V15.6 A2 2 0 0 1 43 17.6 H38 A2 2 0 0 1 36 15.6 V11.6 A2 2 0 0 1 38 9.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="diaper">
    <path class="s" d="M4 11 H44 V21 C36 23 31 30 30 39 H18 C17 30 12 23 4 21 Z"/>
    <path class="s lt" d="M24 30.7 C20.77 28.42 17.35 25.76 17.35 22.72 C17.35 18.73 22.29 17.97 24 21.58 C25.71 17.97 30.65 18.73 30.65 22.72 C30.65 25.76 27.23 28.42 24 30.7 Z"/>
    </g>
    <g data-part="tabs">
    <path class="s ac" d="M5 9.6 H10 A2 2 0 0 1 12 11.6 V15.6 A2 2 0 0 1 10 17.6 H5 A2 2 0 0 1 3 15.6 V11.6 A2 2 0 0 1 5 9.6 Z"/>
    <path class="s ac" d="M38 9.6 H43 A2 2 0 0 1 45 11.6 V15.6 A2 2 0 0 1 43 17.6 H38 A2 2 0 0 1 36 15.6 V11.6 A2 2 0 0 1 38 9.6 Z"/>
    </g>
    </g>`,
  pen: { 0: [17.6, 7.4] },
  parts: { all: null, diaper: "all", tabs: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, sfx: "rasp" },
  ],
};
