// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "folder-user", label: "Folder user", group: "Folders", story: "Folder tips open, face nods", color: "#FFB431", accent: "#20C997",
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
    <path class="sh" d="M27.68 42.98 V41.68 A6.24 6.24 0 0 1 33.92 35.96 H38.08 A6.24 6.24 0 0 1 44.32 41.68 V42.98 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M27.68 42.98 V41.68 A6.24 6.24 0 0 1 33.92 35.96 H38.08 A6.24 6.24 0 0 1 44.32 41.68 V42.98 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M31.71 29.98 A4.29 4.29 0 1 0 40.29 29.98 A4.29 4.29 0 1 0 31.71 29.98 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M31.71 29.98 A4.29 4.29 0 1 0 40.29 29.98 A4.29 4.29 0 1 0 31.71 29.98 Z" fill="#20C997"/>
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
    <path class="gap" d="M27.68 42.98 V41.68 A6.24 6.24 0 0 1 33.92 35.96 H38.08 A6.24 6.24 0 0 1 44.32 41.68 V42.98 Z"/>
    <path d="M27.68 42.98 V41.68 A6.24 6.24 0 0 1 33.92 35.96 H38.08 A6.24 6.24 0 0 1 44.32 41.68 V42.98 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.71 29.98 A4.29 4.29 0 1 0 40.29 29.98 A4.29 4.29 0 1 0 31.71 29.98 Z"/>
    <path d="M31.71 29.98 A4.29 4.29 0 1 0 40.29 29.98 A4.29 4.29 0 1 0 31.71 29.98 Z"/>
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
    <path class="s ac" d="M27.68 42.98 V41.68 A6.24 6.24 0 0 1 33.92 35.96 H38.08 A6.24 6.24 0 0 1 44.32 41.68 V42.98 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.71 29.98 A4.29 4.29 0 1 0 40.29 29.98 A4.29 4.29 0 1 0 31.71 29.98 Z"/>
    </g>
    </g>`,
  pen: { 0: [21.2, 7.4] },
  parts: { back: null, front: null, mark: null, face: "mark" },
  motion: [
    { verb: "open", part: "front", hinge: [23, 41], mode: "fold", fold: 0.72, hold: 260, material: "paper" },
    { verb: "ring", part: "face", pivot: [36, 34.4], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
