// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "folder-camera", label: "Folder camera", group: "Folder types", story: "Folder tips open, shutter snaps", color: "#FFB431", accent: "#9B6BFF",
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
    <path d="M31.4 32.85 Q31.4 31.8 32.45 31.8 L33.1 31.8 Q33.5 31.8 33.72 31.46 L34.08 30.9 Q34.4 30.4 35 30.4 L37 30.4 Q37.6 30.4 37.92 30.9 L38.28 31.46 Q38.5 31.8 38.9 31.8 L39.55 31.8 Q40.6 31.8 40.6 32.85 L40.6 36.9 Q40.6 38.1 39.4 38.1 L32.6 38.1 Q31.4 38.1 31.4 36.9 Z M34.25 34.9 A1.75 1.75 0 1 0 37.75 34.9 A1.75 1.75 0 1 0 34.25 34.9 Z" fill="#fff"/>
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
    <path class="ko" d="M31.4 32.85 Q31.4 31.8 32.45 31.8 L33.1 31.8 Q33.5 31.8 33.72 31.46 L34.08 30.9 Q34.4 30.4 35 30.4 L37 30.4 Q37.6 30.4 37.92 30.9 L38.28 31.46 Q38.5 31.8 38.9 31.8 L39.55 31.8 Q40.6 31.8 40.6 32.85 L40.6 36.9 Q40.6 38.1 39.4 38.1 L32.6 38.1 Q31.4 38.1 31.4 36.9 Z M34.25 34.9 A1.75 1.75 0 1 0 37.75 34.9 A1.75 1.75 0 1 0 34.25 34.9 Z"/>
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
    <path class="s lt" d="M31.4 32.85 Q31.4 31.8 32.45 31.8 L33.1 31.8 Q33.5 31.8 33.72 31.46 L34.08 30.9 Q34.4 30.4 35 30.4 L37 30.4 Q37.6 30.4 37.92 30.9 L38.28 31.46 Q38.5 31.8 38.9 31.8 L39.55 31.8 Q40.6 31.8 40.6 32.85 L40.6 36.9 Q40.6 38.1 39.4 38.1 L32.6 38.1 Q31.4 38.1 31.4 36.9 Z"/>
    <path class="s" d="M34.25 34.9 A1.75 1.75 0 1 0 37.75 34.9 A1.75 1.75 0 1 0 34.25 34.9 Z"/>
    </g>`,
  pen: { 0: [21.2, 7.4] },
  parts: { back: null, front: null, mark: null },
  motion: [
    { verb: "open", part: "front", hinge: [23, 41], mode: "fold", fold: 0.72, hold: 260, material: "paper" },
    { part: "mark", verb: "pop", scale: 1.3, sfx: "shutter", delay: 150 },
  ],
};
