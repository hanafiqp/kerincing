// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "folder-mail", label: "Folder mail", group: "Folder types", story: "Folder tips open, letter hops", color: "#FFB431", accent: "#3F9BFF",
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
    <path class="sh" d="M27.3 34.4 A8.7 8.7 0 1 0 44.7 34.4 A8.7 8.7 0 1 0 27.3 34.4 Z" fill="#3378c9" transform="translate(0 1.1)"/>
    <path d="M27.3 34.4 A8.7 8.7 0 1 0 44.7 34.4 A8.7 8.7 0 1 0 27.3 34.4 Z" fill="#3F9BFF"/>
    <path d="M32.7 31 H39.3 A1.2 1.2 0 0 1 40.5 32.2 V36.6 A1.2 1.2 0 0 1 39.3 37.8 H32.7 A1.2 1.2 0 0 1 31.5 36.6 V32.2 A1.2 1.2 0 0 1 32.7 31 Z M38.9 33 Q38.36 32.28 37.64 32.83 L36.32 33.83 Q36 34.07 35.68 33.83 L34.36 32.83 Q33.64 32.28 33.1 33 L33.1 33 Q32.56 33.72 33.27 34.26 L35.68 36.09 Q36 36.33 36.32 36.09 L38.73 34.26 Q39.44 33.72 38.9 33 Z" fill="#fff"/>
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
    <path class="gap" d="M27.3 34.4 A8.7 8.7 0 1 0 44.7 34.4 A8.7 8.7 0 1 0 27.3 34.4 Z"/>
    <path d="M27.3 34.4 A8.7 8.7 0 1 0 44.7 34.4 A8.7 8.7 0 1 0 27.3 34.4 Z"/>
    <path class="ko" d="M32.7 31 H39.3 A1.2 1.2 0 0 1 40.5 32.2 V36.6 A1.2 1.2 0 0 1 39.3 37.8 H32.7 A1.2 1.2 0 0 1 31.5 36.6 V32.2 A1.2 1.2 0 0 1 32.7 31 Z M38.9 33 Q38.36 32.28 37.64 32.83 L36.32 33.83 Q36 34.07 35.68 33.83 L34.36 32.83 Q33.64 32.28 33.1 33 L33.1 33 Q32.56 33.72 33.27 34.26 L35.68 36.09 Q36 36.33 36.32 36.09 L38.73 34.26 Q39.44 33.72 38.9 33 Z"/>
    </g>`,
  line: `
    <g data-part="back">
    <path class="s" d="M8 7 H16.6 A3 3 0 0 1 19 8.3 L20.6 10.6 H37 A3.4 3.4 0 0 1 40.4 14 V34 H4.6 V10.4 A3.4 3.4 0 0 1 8 7 Z"/>
    </g>
    <g data-part="front">
    <path class="s" d="M7 17 H38.4 A3.2 3.2 0 0 1 41.6 20.4 L40.6 37.8 A3.4 3.4 0 0 1 37.2 41 H7.8 A3.4 3.4 0 0 1 4.4 37.8 L3.8 20.4 A3.2 3.2 0 0 1 7 17 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="36" cy="34.4" r="8.7"/>
    <path class="s lt" d="M32.7 31 H39.3 A1.2 1.2 0 0 1 40.5 32.2 V36.6 A1.2 1.2 0 0 1 39.3 37.8 H32.7 A1.2 1.2 0 0 1 31.5 36.6 V32.2 A1.2 1.2 0 0 1 32.7 31 Z"/>
    <path d="M33.1 33 L36 35.2 L38.9 33"/>
    </g>`,
  pen: { 0: [21.2, 7.4] },
  parts: { back: null, front: null, mark: null },
  motion: [
    { verb: "open", part: "front", hinge: [23, 41], mode: "fold", fold: 0.72, hold: 260, material: "paper" },
    { part: "mark", verb: "slide", by: [0, -2.6], hold: 70, sfx: "rustle", delay: 150 },
  ],
};
