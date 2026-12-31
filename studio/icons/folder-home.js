// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "folder-home", label: "Folder home", group: "Folder types", story: "Folder tips open, house hops", color: "#FFB431", accent: "#5B7CFF",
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
    <path d="M35.31 30.28 Q36 29.7 36.69 30.28 L40.32 33.38 Q40.7 33.7 40.23 33.86 L39.69 34.04 Q39.5 34.1 39.5 34.3 L39.5 37.4 Q39.5 38.4 38.5 38.4 L33.5 38.4 Q32.5 38.4 32.5 37.4 L32.5 34.3 Q32.5 34.1 32.31 34.04 L31.77 33.86 Q31.3 33.7 31.68 33.38 Z M34.95 38.4 Q34.95 38.4 34.95 38.4 L37.05 38.4 Q37.05 38.4 37.05 38.4 L37.05 36.1 Q37.05 35.3 36.25 35.3 L35.75 35.3 Q34.95 35.3 34.95 36.1 Z" fill="#fff"/>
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
    <path class="ko" d="M35.31 30.28 Q36 29.7 36.69 30.28 L40.32 33.38 Q40.7 33.7 40.23 33.86 L39.69 34.04 Q39.5 34.1 39.5 34.3 L39.5 37.4 Q39.5 38.4 38.5 38.4 L33.5 38.4 Q32.5 38.4 32.5 37.4 L32.5 34.3 Q32.5 34.1 32.31 34.04 L31.77 33.86 Q31.3 33.7 31.68 33.38 Z M34.95 38.4 Q34.95 38.4 34.95 38.4 L37.05 38.4 Q37.05 38.4 37.05 38.4 L37.05 36.1 Q37.05 35.3 36.25 35.3 L35.75 35.3 Q34.95 35.3 34.95 36.1 Z"/>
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
    <path class="s lt" d="M35.31 30.28 Q36 29.7 36.69 30.28 L40.32 33.38 Q40.7 33.7 40.23 33.86 L39.69 34.04 Q39.5 34.1 39.5 34.3 L39.5 37.4 Q39.5 38.4 38.5 38.4 L33.5 38.4 Q32.5 38.4 32.5 37.4 L32.5 34.3 Q32.5 34.1 32.31 34.04 L31.77 33.86 Q31.3 33.7 31.68 33.38 Z"/>
    <path class="s" d="M34.95 38.4 Q34.95 38.4 34.95 38.4 L37.05 38.4 Q37.05 38.4 37.05 38.4 L37.05 36.1 Q37.05 35.3 36.25 35.3 L35.75 35.3 Q34.95 35.3 34.95 36.1 Z"/>
    </g>`,
  pen: { 0: [21.2, 7.4] },
  parts: { back: null, front: null, mark: null },
  motion: [
    { verb: "open", part: "front", hinge: [23, 41], mode: "fold", fold: 0.72, hold: 260, material: "paper" },
    { part: "mark", verb: "pop", scale: 1.3, sfx: "knock", origin: "50% 100%", delay: 150 },
  ],
};
