// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "folder-search", label: "Folder search", group: "Folders", story: "Folder tips open, lens looks round", color: "#FFB431", accent: "#46C8FF",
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
    <path class="sh" d="M38.54 39.77 A2 2 0 0 1 41.37 36.94 L44.61 40.19 A2 2 0 0 1 41.79 43.01 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.54 39.77 A2 2 0 0 1 41.37 36.94 L44.61 40.19 A2 2 0 0 1 41.79 43.01 Z" fill="#46C8FF"/>
    <path class="sh" d="M27.8 32.8 A6.6 6.6 0 1 0 41 32.8 A6.6 6.6 0 1 0 27.8 32.8 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M27.8 32.8 A6.6 6.6 0 1 0 41 32.8 A6.6 6.6 0 1 0 27.8 32.8 Z" fill="#46C8FF"/>
    <path d="M30.57 32.8 A3.83 3.83 0 1 0 38.23 32.8 A3.83 3.83 0 1 0 30.57 32.8 Z" fill="#fff"/>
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
    <path class="gap" d="M38.54 39.77 A2 2 0 0 1 41.37 36.94 L44.61 40.19 A2 2 0 0 1 41.79 43.01 Z"/>
    <path class="gap" d="M27.8 32.8 A6.6 6.6 0 1 0 41 32.8 A6.6 6.6 0 1 0 27.8 32.8 Z"/>
    <path d="M38.54 39.77 A2 2 0 0 1 41.37 36.94 L44.61 40.19 A2 2 0 0 1 41.79 43.01 Z"/>
    <path d="M27.8 32.8 A6.6 6.6 0 1 0 41 32.8 A6.6 6.6 0 1 0 27.8 32.8 Z"/>
    <path class="ko" d="M30.77 32.8 A3.63 3.63 0 1 0 38.03 32.8 A3.63 3.63 0 1 0 30.77 32.8 Z"/>
    </g>`,
  line: `
    <g data-part="back">
    <path class="s" d="M8 7 H16.6 A3 3 0 0 1 19 8.3 L20.6 10.6 H37 A3.4 3.4 0 0 1 40.4 14 V34 H4.6 V10.4 A3.4 3.4 0 0 1 8 7 Z"/>
    </g>
    <g data-part="front">
    <path class="s" d="M7 17 H38.4 A3.2 3.2 0 0 1 41.6 20.4 L40.6 37.8 A3.4 3.4 0 0 1 37.2 41 H7.8 A3.4 3.4 0 0 1 4.4 37.8 L3.8 20.4 A3.2 3.2 0 0 1 7 17 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.54 39.77 A2 2 0 0 1 41.37 36.94 L44.61 40.19 A2 2 0 0 1 41.79 43.01 Z"/>
    <circle class="s lt" cx="34.4" cy="32.8" r="6.6"/>
    </g>`,
  pen: { 0: [21.2, 7.4], 2: "M39.6 38 L43.55 41.95" },
  parts: { back: null, front: null, mark: null },
  motion: [
    { verb: "open", part: "front", hinge: [23, 41], mode: "fold", fold: 0.72, hold: 260, material: "paper" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
