// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mail-user", label: "Mail user", group: "Mail", story: "Flap lifts, face nods", color: "#4C8DFF", accent: "#20C997",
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
    <path class="sh" d="M28.28 42.38 V41.08 A6.24 6.24 0 0 1 34.52 35.36 H38.68 A6.24 6.24 0 0 1 44.92 41.08 V42.38 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M28.28 42.38 V41.08 A6.24 6.24 0 0 1 34.52 35.36 H38.68 A6.24 6.24 0 0 1 44.92 41.08 V42.38 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M32.31 29.38 A4.29 4.29 0 1 0 40.89 29.38 A4.29 4.29 0 1 0 32.31 29.38 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M32.31 29.38 A4.29 4.29 0 1 0 40.89 29.38 A4.29 4.29 0 1 0 32.31 29.38 Z" fill="#20C997"/>
    </g>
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
    <path class="gap" d="M28.28 42.38 V41.08 A6.24 6.24 0 0 1 34.52 35.36 H38.68 A6.24 6.24 0 0 1 44.92 41.08 V42.38 Z"/>
    <path d="M28.28 42.38 V41.08 A6.24 6.24 0 0 1 34.52 35.36 H38.68 A6.24 6.24 0 0 1 44.92 41.08 V42.38 Z"/>
    <g data-part="face">
    <path class="gap" d="M32.31 29.38 A4.29 4.29 0 1 0 40.89 29.38 A4.29 4.29 0 1 0 32.31 29.38 Z"/>
    <path d="M32.31 29.38 A4.29 4.29 0 1 0 40.89 29.38 A4.29 4.29 0 1 0 32.31 29.38 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="mail">
    <path class="s" d="M8 7.5 H40 A4 4 0 0 1 44 11.5 V32.5 A4 4 0 0 1 40 36.5 H8 A4 4 0 0 1 4 32.5 V11.5 A4 4 0 0 1 8 7.5 Z"/>
    </g>
    <g data-part="flap">
    <path class="s" d="M8 7.5 H40 Q44 7.5 41.6 9.9 L27.4 22.1 A5.2 5.2 0 0 1 20.6 22.1 L6.4 9.9 Q4 7.5 8 7.5 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M28.28 42.38 V41.08 A6.24 6.24 0 0 1 34.52 35.36 H38.68 A6.24 6.24 0 0 1 44.92 41.08 V42.38 Z"/>
    <g data-part="face">
    <path class="s ac" d="M32.31 29.38 A4.29 4.29 0 1 0 40.89 29.38 A4.29 4.29 0 1 0 32.31 29.38 Z"/>
    </g>
    </g>`,
  pen: { 0: [42.2, 7.4] },
  parts: { mail: null, flap: null, mark: null, face: "mark" },
  motion: [
    { verb: "open", part: "flap", hinge: [24, 7.5], mode: "fold", fold: 0.45, hold: 160, material: "paper" },
    { verb: "ring", part: "face", pivot: [36.6, 33.8], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
