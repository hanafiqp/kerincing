// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "folder-sync", label: "Folder sync", group: "Folders", story: "Folder tips open, arrows turn", color: "#FFB431", accent: "#16C1C8",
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
    <path class="sh" d="M27.1 34.4 A8.9 8.9 0 1 0 44.9 34.4 A8.9 8.9 0 1 0 27.1 34.4 Z" fill="#1494a0" transform="translate(0 1.1)"/>
    <path d="M27.1 34.4 A8.9 8.9 0 1 0 44.9 34.4 A8.9 8.9 0 1 0 27.1 34.4 Z" fill="#16C1C8"/>
    <path d="M31.48 31.79 A5.22 5.22 0 0 1 40.97 32.79 L38.83 33.48 A2.97 2.97 0 0 0 33.42 32.91 Z" fill="#fff"/>
    <path d="M40.52 37.01 A5.22 5.22 0 0 1 31.03 36.01 L33.17 35.32 A2.97 2.97 0 0 0 38.58 35.89 Z" fill="#fff"/>
    <path d="M37.15 33.98 L42.55 32.01 L39.8 35.94 Z" fill="#fff"/>
    <path d="M34.85 34.82 L29.45 36.79 L32.2 32.86 Z" fill="#fff"/>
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
    <path class="gap" d="M27.1 34.4 A8.9 8.9 0 1 0 44.9 34.4 A8.9 8.9 0 1 0 27.1 34.4 Z"/>
    <path d="M27.1 34.4 A8.9 8.9 0 1 0 44.9 34.4 A8.9 8.9 0 1 0 27.1 34.4 Z"/>
    <path class="ko" d="M31.37 31.72 A5.35 5.35 0 0 1 41.09 32.75 L38.71 33.52 A2.85 2.85 0 0 0 33.53 32.98 Z"/>
    <path class="ko" d="M40.63 37.07 A5.35 5.35 0 0 1 30.91 36.05 L33.29 35.28 A2.85 2.85 0 0 0 38.47 35.82 Z"/>
    <path class="ko" d="M37.15 33.98 L42.55 32.01 L39.8 35.94 Z"/>
    <path class="ko" d="M34.85 34.82 L29.45 36.79 L32.2 32.86 Z"/>
    </g>`,
  line: `
    <g data-part="back">
    <path class="s" d="M8 7 H16.6 A3 3 0 0 1 19 8.3 L20.6 10.6 H37 A3.4 3.4 0 0 1 40.4 14 V34 H4.6 V10.4 A3.4 3.4 0 0 1 8 7 Z"/>
    </g>
    <g data-part="front">
    <path class="s" d="M7 17 H38.4 A3.2 3.2 0 0 1 41.6 20.4 L40.6 37.8 A3.4 3.4 0 0 1 37.2 41 H7.8 A3.4 3.4 0 0 1 4.4 37.8 L3.8 20.4 A3.2 3.2 0 0 1 7 17 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="36" cy="34.4" r="8.9"/>
    <path d="M32.15 33 A4.1 4.1 0 0 1 40.09 34.69 M39.85 35.8 A4.1 4.1 0 0 1 31.91 34.11 M42.03 31.97 L40.09 34.69 L37.75 33.39 M29.97 36.83 L31.91 34.11 L34.25 35.41"/>
    </g>`,
  pen: { 0: [21.2, 7.4] },
  parts: { back: null, front: null, mark: null },
  motion: [
    { verb: "open", part: "front", hinge: [23, 41], mode: "fold", fold: 0.72, hold: 260, material: "paper" },
    { verb: "spin", part: "mark", pivot: [36, 34.4], turns: 1, duration: 760, sfx: "loop", delay: 150 },
  ],
};
