// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mail-heart", label: "Mail heart", group: "Mail", story: "Flap lifts, heart beats", color: "#4C8DFF", accent: "#FF5C93",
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
    <path class="sh" d="M36.6 42 C32.18 38.88 27.5 35.24 27.5 31.08 C27.5 25.62 34.26 24.58 36.6 29.52 C38.94 24.58 45.7 25.62 45.7 31.08 C45.7 35.24 41.02 38.88 36.6 42 Z" fill="#c14979" transform="translate(0 1.1)"/>
    <path d="M36.6 42 C32.18 38.88 27.5 35.24 27.5 31.08 C27.5 25.62 34.26 24.58 36.6 29.52 C38.94 24.58 45.7 25.62 45.7 31.08 C45.7 35.24 41.02 38.88 36.6 42 Z" fill="#FF5C93"/>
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
    <path class="gap" d="M36.6 42 C32.18 38.88 27.5 35.24 27.5 31.08 C27.5 25.62 34.26 24.58 36.6 29.52 C38.94 24.58 45.7 25.62 45.7 31.08 C45.7 35.24 41.02 38.88 36.6 42 Z"/>
    <path d="M36.6 42 C32.18 38.88 27.5 35.24 27.5 31.08 C27.5 25.62 34.26 24.58 36.6 29.52 C38.94 24.58 45.7 25.62 45.7 31.08 C45.7 35.24 41.02 38.88 36.6 42 Z"/>
    </g>`,
  line: `
    <g data-part="mail">
    <path class="s" d="M8 7.5 H40 A4 4 0 0 1 44 11.5 V32.5 A4 4 0 0 1 40 36.5 H8 A4 4 0 0 1 4 32.5 V11.5 A4 4 0 0 1 8 7.5 Z"/>
    </g>
    <g data-part="flap">
    <path class="s" d="M8 7.5 H40 Q44 7.5 41.6 9.9 L27.4 22.1 A5.2 5.2 0 0 1 20.6 22.1 L6.4 9.9 Q4 7.5 8 7.5 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M36.6 42 C32.18 38.88 27.5 35.24 27.5 31.08 C27.5 25.62 34.26 24.58 36.6 29.52 C38.94 24.58 45.7 25.62 45.7 31.08 C45.7 35.24 41.02 38.88 36.6 42 Z"/>
    </g>`,
  pen: { 0: [41, 7.4] },
  parts: { mail: null, flap: null, mark: null },
  motion: [
    { verb: "open", part: "flap", hinge: [24, 7.5], mode: "fold", fold: 0.45, hold: 160, material: "paper" },
    { verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150 },
  ],
};
