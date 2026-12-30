// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "folder-check", label: "Folder check", group: "Folders", story: "Folder tips open, check lands", color: "#FFB431", accent: "#2FC274",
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
    <path class="sh" d="M27.3 34.4 A8.7 8.7 0 1 0 44.7 34.4 A8.7 8.7 0 1 0 27.3 34.4 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M27.3 34.4 A8.7 8.7 0 1 0 44.7 34.4 A8.7 8.7 0 1 0 27.3 34.4 Z" fill="#2FC274"/>
    <path d="M31.07 35.73 A1.45 1.45 0 0 1 33.13 33.67 L35.73 36.27 A1.45 1.45 0 0 1 33.67 38.33 Z" fill="#fff"/>
    <path d="M35.77 38.28 A1.45 1.45 0 0 1 33.63 36.32 L38.83 30.62 A1.45 1.45 0 0 1 40.97 32.58 Z" fill="#fff"/>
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
    <path class="ko" d="M31.07 35.73 A1.45 1.45 0 0 1 33.13 33.67 L35.73 36.27 A1.45 1.45 0 0 1 33.67 38.33 Z"/>
    <path class="ko" d="M35.77 38.28 A1.45 1.45 0 0 1 33.63 36.32 L38.83 30.62 A1.45 1.45 0 0 1 40.97 32.58 Z"/>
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
    <path d="M32.1 34.7 L34.7 37.3 L39.9 31.6"/>
    </g>`,
  pen: { 0: [21.2, 7.4] },
  parts: { back: null, front: null, mark: null },
  motion: [
    { verb: "open", part: "front", hinge: [23, 41], mode: "fold", fold: 0.72, hold: 260, material: "paper" },
    { verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150 },
  ],
};
