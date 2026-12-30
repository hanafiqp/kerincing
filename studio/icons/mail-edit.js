// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mail-edit", label: "Mail edit", group: "Mail", story: "Flap lifts, pencil scribbles", color: "#4C8DFF", accent: "#FF8F4A",
  body: "paper", size: 0.6,
  glass: { front: ["flap", "mark"], back: ["mail"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="mail">
    <path class="sh" d="M8 7.5 H40 A4 4 0 0 1 44 11.5 V32.5 A4 4 0 0 1 40 36.5 H8 A4 4 0 0 1 4 32.5 V11.5 A4 4 0 0 1 8 7.5 Z" fill="#3c6ec9" transform="translate(0 1.6)"/>
    <path d="M8 7.5 H40 A4 4 0 0 1 44 11.5 V32.5 A4 4 0 0 1 40 36.5 H8 A4 4 0 0 1 4 32.5 V11.5 A4 4 0 0 1 8 7.5 Z" fill="#4C8DFF"/>
    </g>
    <g data-part="flap">
    <path d="M8 7.5 H40 Q44 7.5 41.6 9.9 L27.4 22.1 A5.2 5.2 0 0 1 20.6 22.1 L6.4 9.9 Q4 7.5 8 7.5 Z" fill="#77a8ff"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M29.53 40.87 L29.95 35.64 L39.43 26.16 Q40.98 24.61 42.54 26.16 L44.24 27.86 Q45.79 29.42 44.24 30.97 L34.76 40.45 Z" fill="#c16f43" transform="translate(0 1.1)"/>
    <path d="M29.53 40.87 L29.95 35.64 L39.43 26.16 Q40.98 24.61 42.54 26.16 L44.24 27.86 Q45.79 29.42 44.24 30.97 L34.76 40.45 Z" fill="#FF8F4A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="mail">
    <path d="M8 7.5 H40 A4 4 0 0 1 44 11.5 V32.5 A4 4 0 0 1 40 36.5 H8 A4 4 0 0 1 4 32.5 V11.5 A4 4 0 0 1 8 7.5 Z"/>
    </g>
    <g data-part="flap">
    <path class="gap" d="M8 7.5 H40 Q44 7.5 41.6 9.9 L27.4 22.1 A5.2 5.2 0 0 1 20.6 22.1 L6.4 9.9 Q4 7.5 8 7.5 Z"/>
    <path d="M8 7.5 H40 Q44 7.5 41.6 9.9 L27.4 22.1 A5.2 5.2 0 0 1 20.6 22.1 L6.4 9.9 Q4 7.5 8 7.5 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M29.53 40.87 L29.95 35.64 L39.43 26.16 Q40.98 24.61 42.54 26.16 L44.24 27.86 Q45.79 29.42 44.24 30.97 L34.76 40.45 Z"/>
    <path d="M29.53 40.87 L29.95 35.64 L39.43 26.16 Q40.98 24.61 42.54 26.16 L44.24 27.86 Q45.79 29.42 44.24 30.97 L34.76 40.45 Z"/>
    <path class="ko" d="M36.95 28.92 A.9 .9 0 0 1 38.23 27.64 L42.76 32.17 A.9 .9 0 0 1 41.48 33.45 Z"/>
    </g>`,
  line: `
    <g data-part="mail">
    <path class="s" d="M8 7.5 H40 A4 4 0 0 1 44 11.5 V32.5 A4 4 0 0 1 40 36.5 H8 A4 4 0 0 1 4 32.5 V11.5 A4 4 0 0 1 8 7.5 Z"/>
    </g>
    <g data-part="flap">
    <path class="s" d="M8 7.5 H40 Q44 7.5 41.6 9.9 L27.4 22.1 A5.2 5.2 0 0 1 20.6 22.1 L6.4 9.9 Q4 7.5 8 7.5 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M29.53 40.87 L29.95 35.64 L39.43 26.16 Q40.98 24.61 42.54 26.16 L44.24 27.86 Q45.79 29.42 44.24 30.97 L34.76 40.45 Z"/>
    <path class="dt" d="M29.95 35.64 L34.76 40.45"/>
    </g>`,
  pen: { 0: [41, 7.4] },
  parts: { mail: null, flap: null, mark: null },
  motion: [
    { verb: "open", part: "flap", hinge: [24, 7.5], mode: "fold", fold: 0.45, hold: 160, material: "paper" },
    { verb: "ring", part: "mark", pivot: [42.6, 27.799999999999997], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150 },
  ],
};
