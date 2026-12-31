// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "macaron", label: "Macaron", group: "More food", story: "Crisp, then soft", color: "#FF5C93", accent: "#FFBE2E",
  body: "food", size: 0.1,
  glass: { front: ["shells"], back: ["cream"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="cream">
    <path class="sh" d="M8.4 20.4 H39.6 A3 3 0 0 1 42.6 23.4 V24.8 A3 3 0 0 1 39.6 27.8 H8.4 A3 3 0 0 1 5.4 24.8 V23.4 A3 3 0 0 1 8.4 20.4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M8.4 20.4 H39.6 A3 3 0 0 1 42.6 23.4 V24.8 A3 3 0 0 1 39.6 27.8 H8.4 A3 3 0 0 1 5.4 24.8 V23.4 A3 3 0 0 1 8.4 20.4 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="shells">
    <path class="sh" d="M6 19 C6 10 14 7 24 7 C34 7 42 10 42 19 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M6 19 C6 10 14 7 24 7 C34 7 42 10 42 19 Z" fill="#FF5C93"/>
    <path class="sh" d="M6 29 H42 C42 38 34 41 24 41 C14 41 6 38 6 29 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M6 29 H42 C42 38 34 41 24 41 C14 41 6 38 6 29 Z" fill="#FF5C93"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="cream">
    <path class="gap" d="M8.4 20.4 H39.6 A3 3 0 0 1 42.6 23.4 V24.8 A3 3 0 0 1 39.6 27.8 H8.4 A3 3 0 0 1 5.4 24.8 V23.4 A3 3 0 0 1 8.4 20.4 Z"/>
    <path d="M8.4 20.4 H39.6 A3 3 0 0 1 42.6 23.4 V24.8 A3 3 0 0 1 39.6 27.8 H8.4 A3 3 0 0 1 5.4 24.8 V23.4 A3 3 0 0 1 8.4 20.4 Z"/>
    </g>
    <g data-part="shells">
    <path class="gap" d="M6 19 C6 10 14 7 24 7 C34 7 42 10 42 19 Z"/>
    <path d="M6 19 C6 10 14 7 24 7 C34 7 42 10 42 19 Z"/>
    <path class="gap" d="M6 29 H42 C42 38 34 41 24 41 C14 41 6 38 6 29 Z"/>
    <path d="M6 29 H42 C42 38 34 41 24 41 C14 41 6 38 6 29 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="cream">
    <path class="s ac" d="M8.4 20.4 H39.6 A3 3 0 0 1 42.6 23.4 V24.8 A3 3 0 0 1 39.6 27.8 H8.4 A3 3 0 0 1 5.4 24.8 V23.4 A3 3 0 0 1 8.4 20.4 Z"/>
    </g>
    <g data-part="shells">
    <path class="s" d="M6 19 C6 10 14 7 24 7 C34 7 42 10 42 19 Z"/>
    <path class="s" d="M6 29 H42 C42 38 34 41 24 41 C14 41 6 38 6 29 Z"/>
    </g>
    </g>`,
  pen: { 0: "M41.3 24.1 L6.7 24.1", 1: [35, 6.2], 2: [27.8, 6.2] },
  parts: { all: null, cream: "all", shells: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.4, sfx: "squish" },
  ],
};
