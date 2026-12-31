// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "map-pin-lock", label: "Map pin lock", group: "Places on the map", story: "Pin hops, lock snaps", color: "#F04A50", accent: "#FFC83D", accent2: "#FFB547",
  body: "plastic", size: 0.5,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="spot">
    <path d="M13.5 41 A10.5 3 0 1 0 34.5 41 A10.5 3 0 1 0 13.5 41 Z" fill="#FFB547"/>
    </g>
    <g data-part="pin">
    <path class="sh" d="M24 41 C19.5 35.5 12 28 12 18 A12 12 0 0 1 36 18 C36 28 28.5 35.5 24 41 Z" fill="#C02E36" transform="translate(0 1.4)"/>
    <path d="M24 41 C19.5 35.5 12 28 12 18 A12 12 0 0 1 36 18 C36 28 28.5 35.5 24 41 Z" fill="#F04A50"/>
    <circle cx="24" cy="18" r="5" fill="#FFE3E3"/>
    <path class="hl" d="M16.5 17 A7.5 7.5 0 0 1 21 10.6" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="sh" d="M30.7 36 V29.6 A5.3 5.3 0 0 1 41.3 29.6 V36 H38.5 V29.6 A2.5 2.5 0 0 0 33.5 29.6 V36 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M30.7 36 V29.6 A5.3 5.3 0 0 1 41.3 29.6 V36 H38.5 V29.6 A2.5 2.5 0 0 0 33.5 29.6 V36 Z" fill="#FFC83D"/>
    </g>
    <path class="sh" d="M31.6 31.4 H40.4 A2.6 2.6 0 0 1 43 34 V39.2 A2.6 2.6 0 0 1 40.4 41.8 H31.6 A2.6 2.6 0 0 1 29 39.2 V34 A2.6 2.6 0 0 1 31.6 31.4 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M31.6 31.4 H40.4 A2.6 2.6 0 0 1 43 34 V39.2 A2.6 2.6 0 0 1 40.4 41.8 H31.6 A2.6 2.6 0 0 1 29 39.2 V34 A2.6 2.6 0 0 1 31.6 31.4 Z" fill="#FFC83D"/>
    <path d="M34.4 36.5 A1.6 1.6 0 1 0 37.6 36.5 A1.6 1.6 0 1 0 34.4 36.5 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="spot">
    <path d="M13.5 41 A10.5 3 0 1 0 34.5 41 A10.5 3 0 1 0 13.5 41 Z"/>
    </g>
    <g data-part="pin">
    <path class="gap" d="M24 41 C19.5 35.5 12 28 12 18 A12 12 0 0 1 36 18 C36 28 28.5 35.5 24 41 Z"/>
    <path d="M24 41 C19.5 35.5 12 28 12 18 A12 12 0 0 1 36 18 C36 28 28.5 35.5 24 41 Z"/>
    <circle class="ko" cx="24" cy="18" r="5"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="gap" d="M30.7 36 V29.6 A5.3 5.3 0 0 1 41.3 29.6 V36 H38.5 V29.6 A2.5 2.5 0 0 0 33.5 29.6 V36 Z"/>
    <path d="M30.7 36 V29.6 A5.3 5.3 0 0 1 41.3 29.6 V36 H38.5 V29.6 A2.5 2.5 0 0 0 33.5 29.6 V36 Z"/>
    </g>
    <path class="gap" d="M31.6 31.4 H40.4 A2.6 2.6 0 0 1 43 34 V39.2 A2.6 2.6 0 0 1 40.4 41.8 H31.6 A2.6 2.6 0 0 1 29 39.2 V34 A2.6 2.6 0 0 1 31.6 31.4 Z"/>
    <path d="M31.6 31.4 H40.4 A2.6 2.6 0 0 1 43 34 V39.2 A2.6 2.6 0 0 1 40.4 41.8 H31.6 A2.6 2.6 0 0 1 29 39.2 V34 A2.6 2.6 0 0 1 31.6 31.4 Z"/>
    <path class="ko" d="M34.3 36.5 A1.7 1.7 0 1 0 37.7 36.5 A1.7 1.7 0 1 0 34.3 36.5 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="spot">
    <path class="s a2" d="M13.5 41 A10.5 3 0 1 0 34.5 41 A10.5 3 0 1 0 13.5 41 Z"/>
    </g>
    <g data-part="pin">
    <path class="s" d="M24 41 C19.5 35.5 12 28 12 18 A12 12 0 0 1 36 18 C36 28 28.5 35.5 24 41 Z"/>
    <circle class="s lt" cx="24" cy="18" r="5"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M32 33 V29.6 A4 4 0 0 1 40 29.6 V33"/>
    </g>
    <path class="s ac" d="M31.6 31.4 H40.4 A2.6 2.6 0 0 1 43 34 V39.2 A2.6 2.6 0 0 1 40.4 41.8 H31.6 A2.6 2.6 0 0 1 29 39.2 V34 A2.6 2.6 0 0 1 31.6 31.4 Z"/>
    <circle class="dot" cx="36" cy="36.5" r="1.4"/>
    </g>`,
  pen: { 0: "M14.8 40.96 L33.2 40.96", 1: [55.4, 6.5] },
  parts: { base: null, spot: "base", pin: "base", mark: null, shackle: "mark" },
  motion: [
    { verb: "slide", by: [0, -4], hold: 50, sfx: "boing", part: "pin" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
