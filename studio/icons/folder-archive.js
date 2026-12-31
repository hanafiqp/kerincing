// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "folder-archive", label: "Folder archive", group: "Folder types", story: "Folder tips open, lid shuts", color: "#FFB431", accent: "#5B7CFF",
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
    <path class="sh" d="M27.3 34.4 A8.7 8.7 0 1 0 44.7 34.4 A8.7 8.7 0 1 0 27.3 34.4 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M27.3 34.4 A8.7 8.7 0 1 0 44.7 34.4 A8.7 8.7 0 1 0 27.3 34.4 Z" fill="#5B7CFF"/>
    <path d="M32.2 30.2 H39.8 A.7 .7 0 0 1 40.5 30.9 V32.2 A.7 .7 0 0 1 39.8 32.9 H32.2 A.7 .7 0 0 1 31.5 32.2 V30.9 A.7 .7 0 0 1 32.2 30.2 Z M32.2 33.8 Q32.2 33.6 32.4 33.6 L39.6 33.6 Q39.8 33.6 39.8 33.8 L39.8 37.7 Q39.8 38.8 38.7 38.8 L33.3 38.8 Q32.2 38.8 32.2 37.7 Z M37 35.6 Q37 34.79 36.19 34.79 L35.81 34.79 Q35 34.79 35 35.6 L35 35.6 Q35 36.41 35.81 36.41 L36.19 36.41 Q37 36.41 37 35.6 Z" fill="#fff"/>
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
    <path class="ko" d="M32.2 30.2 H39.8 A.7 .7 0 0 1 40.5 30.9 V32.2 A.7 .7 0 0 1 39.8 32.9 H32.2 A.7 .7 0 0 1 31.5 32.2 V30.9 A.7 .7 0 0 1 32.2 30.2 Z M32.2 33.8 Q32.2 33.6 32.4 33.6 L39.6 33.6 Q39.8 33.6 39.8 33.8 L39.8 37.7 Q39.8 38.8 38.7 38.8 L33.3 38.8 Q32.2 38.8 32.2 37.7 Z M37 35.6 Q37 34.79 36.19 34.79 L35.81 34.79 Q35 34.79 35 35.6 L35 35.6 Q35 36.41 35.81 36.41 L36.19 36.41 Q37 36.41 37 35.6 Z"/>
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
    <path class="s lt" d="M32.2 30.2 H39.8 A.7 .7 0 0 1 40.5 30.9 V32.2 A.7 .7 0 0 1 39.8 32.9 H32.2 A.7 .7 0 0 1 31.5 32.2 V30.9 A.7 .7 0 0 1 32.2 30.2 Z"/>
    <path class="s lt" d="M32.2 33.8 Q32.2 33.6 32.4 33.6 L39.6 33.6 Q39.8 33.6 39.8 33.8 L39.8 37.7 Q39.8 38.8 38.7 38.8 L33.3 38.8 Q32.2 38.8 32.2 37.7 Z"/>
    <path d="M35 35.6 L37 35.6"/>
    </g>`,
  pen: { 0: [21.2, 7.4] },
  parts: { back: null, front: null, mark: null },
  motion: [
    { verb: "open", part: "front", hinge: [23, 41], mode: "fold", fold: 0.72, hold: 260, material: "paper" },
    { part: "mark", verb: "slide", by: [0, 2.0999999999999996], hold: 70, sfx: "tuck", delay: 150 },
  ],
};
