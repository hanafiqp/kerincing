// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chart-waterfall", label: "Chart waterfall", group: "Charts", story: "Each step falls from the last", color: "#4A90FF", accent: "#FF5263",
  body: "ui", size: 0.8,
  glass: { front: ["up"], back: ["down", "end"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="up">
    <path class="sh" d="M6.4 25 H9.6 A2.4 2.4 0 0 1 12 27.4 V41.6 A2.4 2.4 0 0 1 9.6 44 H6.4 A2.4 2.4 0 0 1 4 41.6 V27.4 A2.4 2.4 0 0 1 6.4 25 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M6.4 25 H9.6 A2.4 2.4 0 0 1 12 27.4 V41.6 A2.4 2.4 0 0 1 9.6 44 H6.4 A2.4 2.4 0 0 1 4 41.6 V27.4 A2.4 2.4 0 0 1 6.4 25 Z" fill="#4A90FF"/>
    <path class="sh" d="M17 12 H20.2 A2.4 2.4 0 0 1 22.6 14.4 V25.6 A2.4 2.4 0 0 1 20.2 28 H17 A2.4 2.4 0 0 1 14.6 25.6 V14.4 A2.4 2.4 0 0 1 17 12 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M17 12 H20.2 A2.4 2.4 0 0 1 22.6 14.4 V25.6 A2.4 2.4 0 0 1 20.2 28 H17 A2.4 2.4 0 0 1 14.6 25.6 V14.4 A2.4 2.4 0 0 1 17 12 Z" fill="#4A90FF"/>
    </g>
    <g data-part="down">
    <path class="sh" d="M27.8 12 H31 A2.4 2.4 0 0 1 33.4 14.4 V22.6 A2.4 2.4 0 0 1 31 25 H27.8 A2.4 2.4 0 0 1 25.4 22.6 V14.4 A2.4 2.4 0 0 1 27.8 12 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M27.8 12 H31 A2.4 2.4 0 0 1 33.4 14.4 V22.6 A2.4 2.4 0 0 1 31 25 H27.8 A2.4 2.4 0 0 1 25.4 22.6 V14.4 A2.4 2.4 0 0 1 27.8 12 Z" fill="#FF5263"/>
    </g>
    <g data-part="end">
    <path class="sh" d="M38.4 22 H41.6 A2.4 2.4 0 0 1 44 24.4 V41.6 A2.4 2.4 0 0 1 41.6 44 H38.4 A2.4 2.4 0 0 1 36 41.6 V24.4 A2.4 2.4 0 0 1 38.4 22 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M38.4 22 H41.6 A2.4 2.4 0 0 1 44 24.4 V41.6 A2.4 2.4 0 0 1 41.6 44 H38.4 A2.4 2.4 0 0 1 36 41.6 V24.4 A2.4 2.4 0 0 1 38.4 22 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="up">
    <path class="gap" d="M6.4 25 H9.6 A2.4 2.4 0 0 1 12 27.4 V41.6 A2.4 2.4 0 0 1 9.6 44 H6.4 A2.4 2.4 0 0 1 4 41.6 V27.4 A2.4 2.4 0 0 1 6.4 25 Z"/>
    <path d="M6.4 25 H9.6 A2.4 2.4 0 0 1 12 27.4 V41.6 A2.4 2.4 0 0 1 9.6 44 H6.4 A2.4 2.4 0 0 1 4 41.6 V27.4 A2.4 2.4 0 0 1 6.4 25 Z"/>
    <path class="gap" d="M17 12 H20.2 A2.4 2.4 0 0 1 22.6 14.4 V25.6 A2.4 2.4 0 0 1 20.2 28 H17 A2.4 2.4 0 0 1 14.6 25.6 V14.4 A2.4 2.4 0 0 1 17 12 Z"/>
    <path d="M17 12 H20.2 A2.4 2.4 0 0 1 22.6 14.4 V25.6 A2.4 2.4 0 0 1 20.2 28 H17 A2.4 2.4 0 0 1 14.6 25.6 V14.4 A2.4 2.4 0 0 1 17 12 Z"/>
    </g>
    <g data-part="down">
    <path class="gap" d="M27.8 12 H31 A2.4 2.4 0 0 1 33.4 14.4 V22.6 A2.4 2.4 0 0 1 31 25 H27.8 A2.4 2.4 0 0 1 25.4 22.6 V14.4 A2.4 2.4 0 0 1 27.8 12 Z"/>
    <path d="M27.8 12 H31 A2.4 2.4 0 0 1 33.4 14.4 V22.6 A2.4 2.4 0 0 1 31 25 H27.8 A2.4 2.4 0 0 1 25.4 22.6 V14.4 A2.4 2.4 0 0 1 27.8 12 Z"/>
    </g>
    <g data-part="end">
    <path class="gap" d="M38.4 22 H41.6 A2.4 2.4 0 0 1 44 24.4 V41.6 A2.4 2.4 0 0 1 41.6 44 H38.4 A2.4 2.4 0 0 1 36 41.6 V24.4 A2.4 2.4 0 0 1 38.4 22 Z"/>
    <path d="M38.4 22 H41.6 A2.4 2.4 0 0 1 44 24.4 V41.6 A2.4 2.4 0 0 1 41.6 44 H38.4 A2.4 2.4 0 0 1 36 41.6 V24.4 A2.4 2.4 0 0 1 38.4 22 Z"/>
    </g>`,
  line: `
    <g data-part="up">
    <path class="s" d="M6.4 25 H9.6 A2.4 2.4 0 0 1 12 27.4 V41.6 A2.4 2.4 0 0 1 9.6 44 H6.4 A2.4 2.4 0 0 1 4 41.6 V27.4 A2.4 2.4 0 0 1 6.4 25 Z"/>
    <path class="s" d="M17 12 H20.2 A2.4 2.4 0 0 1 22.6 14.4 V25.6 A2.4 2.4 0 0 1 20.2 28 H17 A2.4 2.4 0 0 1 14.6 25.6 V14.4 A2.4 2.4 0 0 1 17 12 Z"/>
    </g>
    <g data-part="down">
    <path class="s ac" d="M27.8 12 H31 A2.4 2.4 0 0 1 33.4 14.4 V22.6 A2.4 2.4 0 0 1 31 25 H27.8 A2.4 2.4 0 0 1 25.4 22.6 V14.4 A2.4 2.4 0 0 1 27.8 12 Z"/>
    </g>
    <g data-part="end">
    <path class="s ac" d="M38.4 22 H41.6 A2.4 2.4 0 0 1 44 24.4 V41.6 A2.4 2.4 0 0 1 41.6 44 H38.4 A2.4 2.4 0 0 1 36 41.6 V24.4 A2.4 2.4 0 0 1 38.4 22 Z"/>
    </g>`,
  pen: { 0: [13.4, 5.6], 3: [8.6, 5.6] },
  parts: { up: null, down: null, end: null },
  motion: [
    { verb: "slide", part: "up", by: [0, -3], hold: 50, sfx: "stepdown" },
    { verb: "slide", part: "down", by: [0, 4], hold: 50, sfx: "none", delay: 120 },
    { verb: "slide", part: "end", by: [0, -2], hold: 50, sfx: "none", delay: 220 },
  ],
};
