// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mail-star", label: "Mail star", group: "Mail", story: "Flap lifts, star twirls", color: "#4C8DFF", accent: "#FFC83D",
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
    <path class="sh" d="M36.6 24 L39.66 30.19 L46.49 31.19 L41.55 36.01 L42.71 42.81 L36.6 39.6 L30.49 42.81 L31.65 36.01 L26.71 31.19 L33.54 30.19 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M36.6 24 L39.66 30.19 L46.49 31.19 L41.55 36.01 L42.71 42.81 L36.6 39.6 L30.49 42.81 L31.65 36.01 L26.71 31.19 L33.54 30.19 Z" fill="#FFC83D"/>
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
    <path class="gap" d="M36.6 24 L39.66 30.19 L46.49 31.19 L41.55 36.01 L42.71 42.81 L36.6 39.6 L30.49 42.81 L31.65 36.01 L26.71 31.19 L33.54 30.19 Z"/>
    <path d="M36.6 24 L39.66 30.19 L46.49 31.19 L41.55 36.01 L42.71 42.81 L36.6 39.6 L30.49 42.81 L31.65 36.01 L26.71 31.19 L33.54 30.19 Z"/>
    </g>`,
  line: `
    <g data-part="mail">
    <path class="s" d="M8 7.5 H40 A4 4 0 0 1 44 11.5 V32.5 A4 4 0 0 1 40 36.5 H8 A4 4 0 0 1 4 32.5 V11.5 A4 4 0 0 1 8 7.5 Z"/>
    </g>
    <g data-part="flap">
    <path class="s" d="M8 7.5 H40 Q44 7.5 41.6 9.9 L27.4 22.1 A5.2 5.2 0 0 1 20.6 22.1 L6.4 9.9 Q4 7.5 8 7.5 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M36.6 24 L39.66 30.19 L46.49 31.19 L41.55 36.01 L42.71 42.81 L36.6 39.6 L30.49 42.81 L31.65 36.01 L26.71 31.19 L33.54 30.19 Z"/>
    </g>`,
  pen: { 0: [43.4, 7.4] },
  parts: { mail: null, flap: null, mark: null },
  motion: [
    { verb: "open", part: "flap", hinge: [24, 7.5], mode: "fold", fold: 0.45, hold: 160, material: "paper" },
    { verb: "spin", part: "mark", pivot: [36.6, 34.4], turns: 1, duration: 700, sfx: "sparkle", delay: 150 },
  ],
};
