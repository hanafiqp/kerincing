// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mail-search", label: "Mail search", group: "Mail", story: "Flap lifts, lens looks round", color: "#4C8DFF", accent: "#FFC83D",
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
    <path class="sh" d="M39.14 39.17 A2 2 0 0 1 41.97 36.34 L45.21 39.59 A2 2 0 0 1 42.39 42.41 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M39.14 39.17 A2 2 0 0 1 41.97 36.34 L45.21 39.59 A2 2 0 0 1 42.39 42.41 Z" fill="#FFC83D"/>
    <path class="sh" d="M28.4 32.2 A6.6 6.6 0 1 0 41.6 32.2 A6.6 6.6 0 1 0 28.4 32.2 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M28.4 32.2 A6.6 6.6 0 1 0 41.6 32.2 A6.6 6.6 0 1 0 28.4 32.2 Z" fill="#FFC83D"/>
    <path d="M31.17 32.2 A3.83 3.83 0 1 0 38.83 32.2 A3.83 3.83 0 1 0 31.17 32.2 Z" fill="#fff"/>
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
    <path class="gap" d="M39.14 39.17 A2 2 0 0 1 41.97 36.34 L45.21 39.59 A2 2 0 0 1 42.39 42.41 Z"/>
    <path class="gap" d="M28.4 32.2 A6.6 6.6 0 1 0 41.6 32.2 A6.6 6.6 0 1 0 28.4 32.2 Z"/>
    <path d="M39.14 39.17 A2 2 0 0 1 41.97 36.34 L45.21 39.59 A2 2 0 0 1 42.39 42.41 Z"/>
    <path d="M28.4 32.2 A6.6 6.6 0 1 0 41.6 32.2 A6.6 6.6 0 1 0 28.4 32.2 Z"/>
    <path class="ko" d="M31.37 32.2 A3.63 3.63 0 1 0 38.63 32.2 A3.63 3.63 0 1 0 31.37 32.2 Z"/>
    </g>`,
  line: `
    <g data-part="mail">
    <path class="s" d="M8 7.5 H40 A4 4 0 0 1 44 11.5 V32.5 A4 4 0 0 1 40 36.5 H8 A4 4 0 0 1 4 32.5 V11.5 A4 4 0 0 1 8 7.5 Z"/>
    </g>
    <g data-part="flap">
    <path class="s" d="M8 7.5 H40 Q44 7.5 41.6 9.9 L27.4 22.1 A5.2 5.2 0 0 1 20.6 22.1 L6.4 9.9 Q4 7.5 8 7.5 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M39.14 39.17 A2 2 0 0 1 41.97 36.34 L45.21 39.59 A2 2 0 0 1 42.39 42.41 Z"/>
    <circle class="s lt" cx="35" cy="32.2" r="6.6"/>
    </g>`,
  pen: { 0: [42.8, 7.4], 2: "M40.2 37.4 L44.15 41.35" },
  parts: { mail: null, flap: null, mark: null },
  motion: [
    { verb: "open", part: "flap", hinge: [24, 7.5], mode: "fold", fold: 0.45, hold: 160, material: "paper" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
