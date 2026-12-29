// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chart-grouped", label: "Chart grouped", group: "More charts", story: "Pairs compare side by side", color: "#4A90FF", accent: "#FFBE2E",
  body: "ui", size: 0.8,
  glass: { front: ["a"], back: ["b"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="a">
    <path class="sh" d="M6.6 20 H10 A2.6 2.6 0 0 1 12.6 22.6 V41.4 A2.6 2.6 0 0 1 10 44 H6.6 A2.6 2.6 0 0 1 4 41.4 V22.6 A2.6 2.6 0 0 1 6.6 20 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M6.6 20 H10 A2.6 2.6 0 0 1 12.6 22.6 V41.4 A2.6 2.6 0 0 1 10 44 H6.6 A2.6 2.6 0 0 1 4 41.4 V22.6 A2.6 2.6 0 0 1 6.6 20 Z" fill="#4A90FF"/>
    <path class="sh" d="M28.6 11 H32 A2.6 2.6 0 0 1 34.6 13.6 V41.4 A2.6 2.6 0 0 1 32 44 H28.6 A2.6 2.6 0 0 1 26 41.4 V13.6 A2.6 2.6 0 0 1 28.6 11 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M28.6 11 H32 A2.6 2.6 0 0 1 34.6 13.6 V41.4 A2.6 2.6 0 0 1 32 44 H28.6 A2.6 2.6 0 0 1 26 41.4 V13.6 A2.6 2.6 0 0 1 28.6 11 Z" fill="#4A90FF"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M16.2 30 H19.6 A2.6 2.6 0 0 1 22.2 32.6 V41.4 A2.6 2.6 0 0 1 19.6 44 H16.2 A2.6 2.6 0 0 1 13.6 41.4 V32.6 A2.6 2.6 0 0 1 16.2 30 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M16.2 30 H19.6 A2.6 2.6 0 0 1 22.2 32.6 V41.4 A2.6 2.6 0 0 1 19.6 44 H16.2 A2.6 2.6 0 0 1 13.6 41.4 V32.6 A2.6 2.6 0 0 1 16.2 30 Z" fill="#FFBE2E"/>
    <path class="sh" d="M38.2 24 H41.6 A2.6 2.6 0 0 1 44.2 26.6 V41.4 A2.6 2.6 0 0 1 41.6 44 H38.2 A2.6 2.6 0 0 1 35.6 41.4 V26.6 A2.6 2.6 0 0 1 38.2 24 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M38.2 24 H41.6 A2.6 2.6 0 0 1 44.2 26.6 V41.4 A2.6 2.6 0 0 1 41.6 44 H38.2 A2.6 2.6 0 0 1 35.6 41.4 V26.6 A2.6 2.6 0 0 1 38.2 24 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="a">
    <path class="gap" d="M6.6 20 H10 A2.6 2.6 0 0 1 12.6 22.6 V41.4 A2.6 2.6 0 0 1 10 44 H6.6 A2.6 2.6 0 0 1 4 41.4 V22.6 A2.6 2.6 0 0 1 6.6 20 Z"/>
    <path d="M6.6 20 H10 A2.6 2.6 0 0 1 12.6 22.6 V41.4 A2.6 2.6 0 0 1 10 44 H6.6 A2.6 2.6 0 0 1 4 41.4 V22.6 A2.6 2.6 0 0 1 6.6 20 Z"/>
    <path class="gap" d="M28.6 11 H32 A2.6 2.6 0 0 1 34.6 13.6 V41.4 A2.6 2.6 0 0 1 32 44 H28.6 A2.6 2.6 0 0 1 26 41.4 V13.6 A2.6 2.6 0 0 1 28.6 11 Z"/>
    <path d="M28.6 11 H32 A2.6 2.6 0 0 1 34.6 13.6 V41.4 A2.6 2.6 0 0 1 32 44 H28.6 A2.6 2.6 0 0 1 26 41.4 V13.6 A2.6 2.6 0 0 1 28.6 11 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M16.2 30 H19.6 A2.6 2.6 0 0 1 22.2 32.6 V41.4 A2.6 2.6 0 0 1 19.6 44 H16.2 A2.6 2.6 0 0 1 13.6 41.4 V32.6 A2.6 2.6 0 0 1 16.2 30 Z"/>
    <path d="M16.2 30 H19.6 A2.6 2.6 0 0 1 22.2 32.6 V41.4 A2.6 2.6 0 0 1 19.6 44 H16.2 A2.6 2.6 0 0 1 13.6 41.4 V32.6 A2.6 2.6 0 0 1 16.2 30 Z"/>
    <path class="gap" d="M38.2 24 H41.6 A2.6 2.6 0 0 1 44.2 26.6 V41.4 A2.6 2.6 0 0 1 41.6 44 H38.2 A2.6 2.6 0 0 1 35.6 41.4 V26.6 A2.6 2.6 0 0 1 38.2 24 Z"/>
    <path d="M38.2 24 H41.6 A2.6 2.6 0 0 1 44.2 26.6 V41.4 A2.6 2.6 0 0 1 41.6 44 H38.2 A2.6 2.6 0 0 1 35.6 41.4 V26.6 A2.6 2.6 0 0 1 38.2 24 Z"/>
    </g>`,
  line: `
    <g data-part="a">
    <path class="s" d="M6.6 20 H10 A2.6 2.6 0 0 1 12.6 22.6 V41.4 A2.6 2.6 0 0 1 10 44 H6.6 A2.6 2.6 0 0 1 4 41.4 V22.6 A2.6 2.6 0 0 1 6.6 20 Z"/>
    <path class="s" d="M28.6 11 H32 A2.6 2.6 0 0 1 34.6 13.6 V41.4 A2.6 2.6 0 0 1 32 44 H28.6 A2.6 2.6 0 0 1 26 41.4 V13.6 A2.6 2.6 0 0 1 28.6 11 Z"/>
    </g>
    <g data-part="b">
    <path class="s ac" d="M16.2 30 H19.6 A2.6 2.6 0 0 1 22.2 32.6 V41.4 A2.6 2.6 0 0 1 19.6 44 H16.2 A2.6 2.6 0 0 1 13.6 41.4 V32.6 A2.6 2.6 0 0 1 16.2 30 Z"/>
    <path class="s ac" d="M38.2 24 H41.6 A2.6 2.6 0 0 1 44.2 26.6 V41.4 A2.6 2.6 0 0 1 41.6 44 H38.2 A2.6 2.6 0 0 1 35.6 41.4 V26.6 A2.6 2.6 0 0 1 38.2 24 Z"/>
    </g>`,
  parts: { a: null, b: null },
  motion: [
    { verb: "slide", part: "a", by: [0, -3], hold: 50, sfx: "click" },
    { verb: "slide", part: "b", by: [0, -3], hold: 50, sfx: "none", delay: 110 },
  ],
};
