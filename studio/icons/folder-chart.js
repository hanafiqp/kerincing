// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "folder-chart", label: "Folder chart", group: "Folder types", story: "Folder tips open, bars grow", color: "#FFB431", accent: "#2FC274",
  body: "paper", size: 1.2,
  glass: { front: ["mark"], back: ["back", "front"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="back">
    <path class="sh" d="M8 7 H16.6 A3 3 0 0 1 19 8.3 L20.6 10.6 H37 A3.4 3.4 0 0 1 40.4 14 V34 H4.6 V10.4 A3.4 3.4 0 0 1 8 7 Z" fill="#c18a31" transform="translate(0 0)"/>
    <path d="M8 7 H16.6 A3 3 0 0 1 19 8.3 L20.6 10.6 H37 A3.4 3.4 0 0 1 40.4 14 V34 H4.6 V10.4 A3.4 3.4 0 0 1 8 7 Z" fill="#FFB431"/>
    </g>
    <g data-part="front">
    <path class="sh" d="M7 17 H38.4 A3.2 3.2 0 0 1 41.6 20.4 L40.6 37.8 A3.4 3.4 0 0 1 37.2 41 H7.8 A3.4 3.4 0 0 1 4.4 37.8 L3.8 20.4 A3.2 3.2 0 0 1 7 17 Z" fill="#c18a31" transform="translate(0 1.6)"/>
    <path d="M7 17 H38.4 A3.2 3.2 0 0 1 41.6 20.4 L40.6 37.8 A3.4 3.4 0 0 1 37.2 41 H7.8 A3.4 3.4 0 0 1 4.4 37.8 L3.8 20.4 A3.2 3.2 0 0 1 7 17 Z" fill="#FFB431"/>
    </g>
    <g data-part="mark">
    <g data-part="bar1">
    <path class="sh" d="M30.3 35.9 H31.7 A1 1 0 0 1 32.7 36.9 V39.4 A1 1 0 0 1 31.7 40.4 H30.3 A1 1 0 0 1 29.3 39.4 V36.9 A1 1 0 0 1 30.3 35.9 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M30.3 35.9 H31.7 A1 1 0 0 1 32.7 36.9 V39.4 A1 1 0 0 1 31.7 40.4 H30.3 A1 1 0 0 1 29.3 39.4 V36.9 A1 1 0 0 1 30.3 35.9 Z" fill="#2FC274"/>
    </g>
    <g data-part="bar2">
    <path class="sh" d="M35.3 31.9 H36.7 A1 1 0 0 1 37.7 32.9 V39.4 A1 1 0 0 1 36.7 40.4 H35.3 A1 1 0 0 1 34.3 39.4 V32.9 A1 1 0 0 1 35.3 31.9 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M35.3 31.9 H36.7 A1 1 0 0 1 37.7 32.9 V39.4 A1 1 0 0 1 36.7 40.4 H35.3 A1 1 0 0 1 34.3 39.4 V32.9 A1 1 0 0 1 35.3 31.9 Z" fill="#2FC274"/>
    </g>
    <g data-part="bar3">
    <path class="sh" d="M40.3 28.8 H41.7 A1 1 0 0 1 42.7 29.8 V39.4 A1 1 0 0 1 41.7 40.4 H40.3 A1 1 0 0 1 39.3 39.4 V29.8 A1 1 0 0 1 40.3 28.8 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M40.3 28.8 H41.7 A1 1 0 0 1 42.7 29.8 V39.4 A1 1 0 0 1 41.7 40.4 H40.3 A1 1 0 0 1 39.3 39.4 V29.8 A1 1 0 0 1 40.3 28.8 Z" fill="#2FC274"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="back">
    <path class="gap" d="M8 7 H16.6 A3 3 0 0 1 19 8.3 L20.6 10.6 H37 A3.4 3.4 0 0 1 40.4 14 V34 H4.6 V10.4 A3.4 3.4 0 0 1 8 7 Z"/>
    <path d="M8 7 H16.6 A3 3 0 0 1 19 8.3 L20.6 10.6 H37 A3.4 3.4 0 0 1 40.4 14 V34 H4.6 V10.4 A3.4 3.4 0 0 1 8 7 Z"/>
    </g>
    <g data-part="front">
    <path class="gap" d="M7 17 H38.4 A3.2 3.2 0 0 1 41.6 20.4 L40.6 37.8 A3.4 3.4 0 0 1 37.2 41 H7.8 A3.4 3.4 0 0 1 4.4 37.8 L3.8 20.4 A3.2 3.2 0 0 1 7 17 Z"/>
    <path d="M7 17 H38.4 A3.2 3.2 0 0 1 41.6 20.4 L40.6 37.8 A3.4 3.4 0 0 1 37.2 41 H7.8 A3.4 3.4 0 0 1 4.4 37.8 L3.8 20.4 A3.2 3.2 0 0 1 7 17 Z"/>
    </g>
    <g data-part="mark">
    <g data-part="bar1">
    <path class="gap" d="M30.3 35.9 H31.7 A1 1 0 0 1 32.7 36.9 V39.4 A1 1 0 0 1 31.7 40.4 H30.3 A1 1 0 0 1 29.3 39.4 V36.9 A1 1 0 0 1 30.3 35.9 Z"/>
    <path d="M30.3 35.9 H31.7 A1 1 0 0 1 32.7 36.9 V39.4 A1 1 0 0 1 31.7 40.4 H30.3 A1 1 0 0 1 29.3 39.4 V36.9 A1 1 0 0 1 30.3 35.9 Z"/>
    </g>
    <g data-part="bar2">
    <path class="gap" d="M35.3 31.9 H36.7 A1 1 0 0 1 37.7 32.9 V39.4 A1 1 0 0 1 36.7 40.4 H35.3 A1 1 0 0 1 34.3 39.4 V32.9 A1 1 0 0 1 35.3 31.9 Z"/>
    <path d="M35.3 31.9 H36.7 A1 1 0 0 1 37.7 32.9 V39.4 A1 1 0 0 1 36.7 40.4 H35.3 A1 1 0 0 1 34.3 39.4 V32.9 A1 1 0 0 1 35.3 31.9 Z"/>
    </g>
    <g data-part="bar3">
    <path class="gap" d="M40.3 28.8 H41.7 A1 1 0 0 1 42.7 29.8 V39.4 A1 1 0 0 1 41.7 40.4 H40.3 A1 1 0 0 1 39.3 39.4 V29.8 A1 1 0 0 1 40.3 28.8 Z"/>
    <path d="M40.3 28.8 H41.7 A1 1 0 0 1 42.7 29.8 V39.4 A1 1 0 0 1 41.7 40.4 H40.3 A1 1 0 0 1 39.3 39.4 V29.8 A1 1 0 0 1 40.3 28.8 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="back">
    <path class="s" d="M8 7 H16.6 A3 3 0 0 1 19 8.3 L20.6 10.6 H37 A3.4 3.4 0 0 1 40.4 14 V34 H4.6 V10.4 A3.4 3.4 0 0 1 8 7 Z"/>
    </g>
    <g data-part="front">
    <path class="s" d="M7 17 H38.4 A3.2 3.2 0 0 1 41.6 20.4 L40.6 37.8 A3.4 3.4 0 0 1 37.2 41 H7.8 A3.4 3.4 0 0 1 4.4 37.8 L3.8 20.4 A3.2 3.2 0 0 1 7 17 Z"/>
    </g>
    <g data-part="mark">
    <g data-part="bar1">
    <path class="s ac" d="M30.3 35.9 H31.7 A1 1 0 0 1 32.7 36.9 V39.4 A1 1 0 0 1 31.7 40.4 H30.3 A1 1 0 0 1 29.3 39.4 V36.9 A1 1 0 0 1 30.3 35.9 Z"/>
    </g>
    <g data-part="bar2">
    <path class="s ac" d="M35.3 31.9 H36.7 A1 1 0 0 1 37.7 32.9 V39.4 A1 1 0 0 1 36.7 40.4 H35.3 A1 1 0 0 1 34.3 39.4 V32.9 A1 1 0 0 1 35.3 31.9 Z"/>
    </g>
    <g data-part="bar3">
    <path class="s ac" d="M40.3 28.8 H41.7 A1 1 0 0 1 42.7 29.8 V39.4 A1 1 0 0 1 41.7 40.4 H40.3 A1 1 0 0 1 39.3 39.4 V29.8 A1 1 0 0 1 40.3 28.8 Z"/>
    </g>
    </g>`,
  pen: { 0: [21.2, 7.4] },
  parts: { back: null, front: null, mark: null, bar1: "mark", bar2: "mark", bar3: "mark" },
  motion: [
    { verb: "open", part: "front", hinge: [23, 41], mode: "fold", fold: 0.72, hold: 260, material: "paper" },
    { verb: "pop", part: "bar1", scale: 1.35, origin: "50% 100%", delay: 150, sfx: "count" },
    { verb: "pop", part: "bar2", scale: 1.35, origin: "50% 100%", delay: 260, sfx: "none" },
    { verb: "pop", part: "bar3", scale: 1.35, origin: "50% 100%", delay: 370, sfx: "none" },
  ],
};
