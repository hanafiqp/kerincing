// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "phone-lock", label: "Phone lock", group: "Calls & calendar", story: "Handset rattles, lock snaps", color: "#22C55E", accent: "#FFC83D",
  body: "plastic", size: 0.7,
  glass: { front: ["mark"], back: ["handset"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="handset">
    <path class="sh" d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z" fill="#1d9752" transform="translate(0 1.6)"/>
    <path d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z" fill="#22C55E"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="sh" d="M30.3 16 V9.6 A5.3 5.3 0 0 1 40.9 9.6 V16 H38.1 V9.6 A2.5 2.5 0 0 0 33.1 9.6 V16 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M30.3 16 V9.6 A5.3 5.3 0 0 1 40.9 9.6 V16 H38.1 V9.6 A2.5 2.5 0 0 0 33.1 9.6 V16 Z" fill="#FFC83D"/>
    </g>
    <path class="sh" d="M31.2 11.4 H40 A2.6 2.6 0 0 1 42.6 14 V19.2 A2.6 2.6 0 0 1 40 21.8 H31.2 A2.6 2.6 0 0 1 28.6 19.2 V14 A2.6 2.6 0 0 1 31.2 11.4 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M31.2 11.4 H40 A2.6 2.6 0 0 1 42.6 14 V19.2 A2.6 2.6 0 0 1 40 21.8 H31.2 A2.6 2.6 0 0 1 28.6 19.2 V14 A2.6 2.6 0 0 1 31.2 11.4 Z" fill="#FFC83D"/>
    <path d="M34 16.5 A1.6 1.6 0 1 0 37.2 16.5 A1.6 1.6 0 1 0 34 16.5 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="handset">
    <path class="gap" d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z"/>
    <path d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="gap" d="M30.3 16 V9.6 A5.3 5.3 0 0 1 40.9 9.6 V16 H38.1 V9.6 A2.5 2.5 0 0 0 33.1 9.6 V16 Z"/>
    <path d="M30.3 16 V9.6 A5.3 5.3 0 0 1 40.9 9.6 V16 H38.1 V9.6 A2.5 2.5 0 0 0 33.1 9.6 V16 Z"/>
    </g>
    <path class="gap" d="M31.2 11.4 H40 A2.6 2.6 0 0 1 42.6 14 V19.2 A2.6 2.6 0 0 1 40 21.8 H31.2 A2.6 2.6 0 0 1 28.6 19.2 V14 A2.6 2.6 0 0 1 31.2 11.4 Z"/>
    <path d="M31.2 11.4 H40 A2.6 2.6 0 0 1 42.6 14 V19.2 A2.6 2.6 0 0 1 40 21.8 H31.2 A2.6 2.6 0 0 1 28.6 19.2 V14 A2.6 2.6 0 0 1 31.2 11.4 Z"/>
    <path class="ko" d="M33.9 16.5 A1.7 1.7 0 1 0 37.3 16.5 A1.7 1.7 0 1 0 33.9 16.5 Z"/>
    </g>`,
  line: `
    <g data-part="handset">
    <path class="s" d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.6 13 V9.6 A4 4 0 0 1 39.6 9.6 V13"/>
    </g>
    <path class="s ac" d="M31.2 11.4 H40 A2.6 2.6 0 0 1 42.6 14 V19.2 A2.6 2.6 0 0 1 40 21.8 H31.2 A2.6 2.6 0 0 1 28.6 19.2 V14 A2.6 2.6 0 0 1 31.2 11.4 Z"/>
    <circle class="dot" cx="35.6" cy="16.5" r="1.4"/>
    </g>`,
  pen: { 0: [50, 7.4] },
  parts: { handset: null, mark: null, shackle: "mark" },
  motion: [
    { verb: "ring", part: "handset", pivot: [20, 28], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "phone-ring" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
