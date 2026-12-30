// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mail-lock", label: "Mail lock", group: "Mail", story: "Flap lifts, lock snaps", color: "#4C8DFF", accent: "#FFC83D",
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
    <g data-part="shackle">
    <path class="sh" d="M31.3 36.8 V30.4 A5.3 5.3 0 0 1 41.9 30.4 V36.8 H39.1 V30.4 A2.5 2.5 0 0 0 34.1 30.4 V36.8 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M31.3 36.8 V30.4 A5.3 5.3 0 0 1 41.9 30.4 V36.8 H39.1 V30.4 A2.5 2.5 0 0 0 34.1 30.4 V36.8 Z" fill="#FFC83D"/>
    </g>
    <path class="sh" d="M32.2 32.2 H41 A2.6 2.6 0 0 1 43.6 34.8 V40 A2.6 2.6 0 0 1 41 42.6 H32.2 A2.6 2.6 0 0 1 29.6 40 V34.8 A2.6 2.6 0 0 1 32.2 32.2 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M32.2 32.2 H41 A2.6 2.6 0 0 1 43.6 34.8 V40 A2.6 2.6 0 0 1 41 42.6 H32.2 A2.6 2.6 0 0 1 29.6 40 V34.8 A2.6 2.6 0 0 1 32.2 32.2 Z" fill="#FFC83D"/>
    <path d="M35 37.3 A1.6 1.6 0 1 0 38.2 37.3 A1.6 1.6 0 1 0 35 37.3 Z" fill="#fff"/>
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
    <g data-part="shackle">
    <path class="gap" d="M31.3 36.8 V30.4 A5.3 5.3 0 0 1 41.9 30.4 V36.8 H39.1 V30.4 A2.5 2.5 0 0 0 34.1 30.4 V36.8 Z"/>
    <path d="M31.3 36.8 V30.4 A5.3 5.3 0 0 1 41.9 30.4 V36.8 H39.1 V30.4 A2.5 2.5 0 0 0 34.1 30.4 V36.8 Z"/>
    </g>
    <path class="gap" d="M32.2 32.2 H41 A2.6 2.6 0 0 1 43.6 34.8 V40 A2.6 2.6 0 0 1 41 42.6 H32.2 A2.6 2.6 0 0 1 29.6 40 V34.8 A2.6 2.6 0 0 1 32.2 32.2 Z"/>
    <path d="M32.2 32.2 H41 A2.6 2.6 0 0 1 43.6 34.8 V40 A2.6 2.6 0 0 1 41 42.6 H32.2 A2.6 2.6 0 0 1 29.6 40 V34.8 A2.6 2.6 0 0 1 32.2 32.2 Z"/>
    <path class="ko" d="M34.9 37.3 A1.7 1.7 0 1 0 38.3 37.3 A1.7 1.7 0 1 0 34.9 37.3 Z"/>
    </g>`,
  line: `
    <g data-part="mail">
    <path class="s" d="M8 7.5 H40 A4 4 0 0 1 44 11.5 V32.5 A4 4 0 0 1 40 36.5 H8 A4 4 0 0 1 4 32.5 V11.5 A4 4 0 0 1 8 7.5 Z"/>
    </g>
    <g data-part="flap">
    <path class="s" d="M8 7.5 H40 Q44 7.5 41.6 9.9 L27.4 22.1 A5.2 5.2 0 0 1 20.6 22.1 L6.4 9.9 Q4 7.5 8 7.5 Z"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M32.6 33.8 V30.4 A4 4 0 0 1 40.6 30.4 V33.8"/>
    </g>
    <path class="s ac" d="M32.2 32.2 H41 A2.6 2.6 0 0 1 43.6 34.8 V40 A2.6 2.6 0 0 1 41 42.6 H32.2 A2.6 2.6 0 0 1 29.6 40 V34.8 A2.6 2.6 0 0 1 32.2 32.2 Z"/>
    <circle class="dot" cx="36.6" cy="37.3" r="1.4"/>
    </g>`,
  pen: { 0: [42.8, 7.4] },
  parts: { mail: null, flap: null, mark: null, shackle: "mark" },
  motion: [
    { verb: "open", part: "flap", hinge: [24, 7.5], mode: "fold", fold: 0.45, hold: 160, material: "paper" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
