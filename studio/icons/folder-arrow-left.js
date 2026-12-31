// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "folder-arrow-left", label: "Folder arrow left", group: "Folder types", story: "Folder tips open, arrow darts", color: "#FFB431", accent: "#9B6BFF",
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
    <path class="sh" d="M27.3 34.4 A8.7 8.7 0 1 0 44.7 34.4 A8.7 8.7 0 1 0 27.3 34.4 Z" fill="#7754c9" transform="translate(0 1.1)"/>
    <path d="M27.3 34.4 A8.7 8.7 0 1 0 44.7 34.4 A8.7 8.7 0 1 0 27.3 34.4 Z" fill="#9B6BFF"/>
    <path d="M40.1 34.4 Q40.1 32.95 38.65 32.95 L33.75 32.95 Q32.3 32.95 32.3 34.4 L32.3 34.4 Q32.3 35.85 33.75 35.85 L38.65 35.85 Q40.1 35.85 40.1 34.4 Z" fill="#fff"/>
    <path d="M35.6 37.9 Q36.63 36.87 35.6 35.85 L34.72 34.97 Q34.15 34.4 34.72 33.83 L35.6 32.95 Q36.63 31.93 35.6 30.9 L35.6 30.9 Q34.57 29.87 33.55 30.9 L30.62 33.83 Q30.05 34.4 30.62 34.97 L33.55 37.9 Q34.57 38.93 35.6 37.9 Z" fill="#fff"/>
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
    <path class="ko" d="M40.1 34.4 Q40.1 32.95 38.65 32.95 L33.75 32.95 Q32.3 32.95 32.3 34.4 L32.3 34.4 Q32.3 35.85 33.75 35.85 L38.65 35.85 Q40.1 35.85 40.1 34.4 Z"/>
    <path class="ko" d="M35.6 37.9 Q36.63 36.87 35.6 35.85 L34.72 34.97 Q34.15 34.4 34.72 33.83 L35.6 32.95 Q36.63 31.93 35.6 30.9 L35.6 30.9 Q34.57 29.87 33.55 30.9 L30.62 33.83 Q30.05 34.4 30.62 34.97 L33.55 37.9 Q34.57 38.93 35.6 37.9 Z"/>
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
    <path d="M40.1 34.4 L32.3 34.4 M35.6 37.9 L32.1 34.4 L35.6 30.9"/>
    </g>`,
  pen: { 0: [21.2, 7.4] },
  parts: { back: null, front: null, mark: null },
  motion: [
    { verb: "open", part: "front", hinge: [23, 41], mode: "fold", fold: 0.72, hold: 260, material: "paper" },
    { part: "mark", verb: "slide", by: [-3.4, 0], hold: 70, sfx: "glide", delay: 150 },
  ],
};
