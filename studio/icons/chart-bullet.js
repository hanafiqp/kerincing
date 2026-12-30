// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chart-bullet", label: "Chart bullet", group: "Charts", story: "Bar shoots for the mark", color: "#FF5263", accent: "#CBD5EA",
  body: "ui", size: 0.6,
  glass: { front: ["bar"], back: ["back", "goal"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="back">
    <path class="sh" d="M8.6 14 H39.4 A5 5 0 0 1 44.4 19 V29 A5 5 0 0 1 39.4 34 H8.6 A5 5 0 0 1 3.6 29 V19 A5 5 0 0 1 8.6 14 Z" fill="#9aa3ba" transform="translate(0 1.6)"/>
    <path d="M8.6 14 H39.4 A5 5 0 0 1 44.4 19 V29 A5 5 0 0 1 39.4 34 H8.6 A5 5 0 0 1 3.6 29 V19 A5 5 0 0 1 8.6 14 Z" fill="#CBD5EA"/>
    </g>
    <g data-part="bar">
    <path class="sh" d="M6.6 19.4 H24.6 A3 3 0 0 1 27.6 22.4 V25.6 A3 3 0 0 1 24.6 28.6 H6.6 A3 3 0 0 1 3.6 25.6 V22.4 A3 3 0 0 1 6.6 19.4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M6.6 19.4 H24.6 A3 3 0 0 1 27.6 22.4 V25.6 A3 3 0 0 1 24.6 28.6 H6.6 A3 3 0 0 1 3.6 25.6 V22.4 A3 3 0 0 1 6.6 19.4 Z" fill="#FF5263"/>
    </g>
    <g data-part="goal">
    <path class="sh" d="M35.6 8.6 H36 A2.6 2.6 0 0 1 38.6 11.2 V36.8 A2.6 2.6 0 0 1 36 39.4 H35.6 A2.6 2.6 0 0 1 33 36.8 V11.2 A2.6 2.6 0 0 1 35.6 8.6 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M35.6 8.6 H36 A2.6 2.6 0 0 1 38.6 11.2 V36.8 A2.6 2.6 0 0 1 36 39.4 H35.6 A2.6 2.6 0 0 1 33 36.8 V11.2 A2.6 2.6 0 0 1 35.6 8.6 Z" fill="#4B5BD6"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="back">
    <path class="gap" d="M8.6 14 H39.4 A5 5 0 0 1 44.4 19 V29 A5 5 0 0 1 39.4 34 H8.6 A5 5 0 0 1 3.6 29 V19 A5 5 0 0 1 8.6 14 Z"/>
    <path d="M8.6 14 H39.4 A5 5 0 0 1 44.4 19 V29 A5 5 0 0 1 39.4 34 H8.6 A5 5 0 0 1 3.6 29 V19 A5 5 0 0 1 8.6 14 Z"/>
    </g>
    <g data-part="bar">
    <path class="gap" d="M6.6 19.4 H24.6 A3 3 0 0 1 27.6 22.4 V25.6 A3 3 0 0 1 24.6 28.6 H6.6 A3 3 0 0 1 3.6 25.6 V22.4 A3 3 0 0 1 6.6 19.4 Z"/>
    <path d="M6.6 19.4 H24.6 A3 3 0 0 1 27.6 22.4 V25.6 A3 3 0 0 1 24.6 28.6 H6.6 A3 3 0 0 1 3.6 25.6 V22.4 A3 3 0 0 1 6.6 19.4 Z"/>
    </g>
    <g data-part="goal">
    <path class="gap" d="M35.6 8.6 H36 A2.6 2.6 0 0 1 38.6 11.2 V36.8 A2.6 2.6 0 0 1 36 39.4 H35.6 A2.6 2.6 0 0 1 33 36.8 V11.2 A2.6 2.6 0 0 1 35.6 8.6 Z"/>
    <path d="M35.6 8.6 H36 A2.6 2.6 0 0 1 38.6 11.2 V36.8 A2.6 2.6 0 0 1 36 39.4 H35.6 A2.6 2.6 0 0 1 33 36.8 V11.2 A2.6 2.6 0 0 1 35.6 8.6 Z"/>
    </g>`,
  line: `
    <g data-part="back">
    <path class="s ac" d="M8.6 14 H39.4 A5 5 0 0 1 44.4 19 V29 A5 5 0 0 1 39.4 34 H8.6 A5 5 0 0 1 3.6 29 V19 A5 5 0 0 1 8.6 14 Z"/>
    </g>
    <g data-part="bar">
    <path class="s" d="M6.6 19.4 H24.6 A3 3 0 0 1 27.6 22.4 V25.6 A3 3 0 0 1 24.6 28.6 H6.6 A3 3 0 0 1 3.6 25.6 V22.4 A3 3 0 0 1 6.6 19.4 Z"/>
    </g>
    <g data-part="goal">
    <path class="s ac" d="M35.6 8.6 H36 A2.6 2.6 0 0 1 38.6 11.2 V36.8 A2.6 2.6 0 0 1 36 39.4 H35.6 A2.6 2.6 0 0 1 33 36.8 V11.2 A2.6 2.6 0 0 1 35.6 8.6 Z"/>
    </g>`,
  pen: { 0: [38.6, 7.4], 2: "M35.8 9.9 L35.8 38.1" },
  parts: { back: null, bar: null, goal: null },
  motion: [
    { verb: "slide", part: "bar", by: [4, 0], hold: 50, sfx: "grow" },
  ],
};
