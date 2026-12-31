// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mic-lock", label: "Mic lock", group: "Sound actions", story: "Mic drops, lock snaps", color: "#6E7BFF", accent: "#FFC83D",
  body: "metal", size: 0.8,
  glass: { front: ["mark"], back: ["stand", "head"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="stand">
    <path class="sh" d="M9.4 20.4 A2.3 2.3 0 0 1 14 20.4 V22 A10 10 0 0 0 34 22 V20.4 A2.3 2.3 0 0 1 38.6 20.4 V22 A14.6 14.6 0 0 1 26.3 36.4 V40 H31 A2.3 2.3 0 0 1 31 44.6 H17 A2.3 2.3 0 0 1 17 40 H21.7 V36.4 A14.6 14.6 0 0 1 9.4 22 Z" fill="#5660c9" transform="translate(0 1.6)"/>
    <path d="M9.4 20.4 A2.3 2.3 0 0 1 14 20.4 V22 A10 10 0 0 0 34 22 V20.4 A2.3 2.3 0 0 1 38.6 20.4 V22 A14.6 14.6 0 0 1 26.3 36.4 V40 H31 A2.3 2.3 0 0 1 31 44.6 H17 A2.3 2.3 0 0 1 17 40 H21.7 V36.4 A14.6 14.6 0 0 1 9.4 22 Z" fill="#6E7BFF"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M24 3.4 H24 A8.4 8.4 0 0 1 32.4 11.8 V21 A8.4 8.4 0 0 1 24 29.4 H24 A8.4 8.4 0 0 1 15.6 21 V11.8 A8.4 8.4 0 0 1 24 3.4 Z" fill="#5660c9" transform="translate(0 1.6)"/>
    <path d="M24 3.4 H24 A8.4 8.4 0 0 1 32.4 11.8 V21 A8.4 8.4 0 0 1 24 29.4 H24 A8.4 8.4 0 0 1 15.6 21 V11.8 A8.4 8.4 0 0 1 24 3.4 Z" fill="#6E7BFF"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="sh" d="M29.7 37 V30.6 A5.3 5.3 0 0 1 40.3 30.6 V37 H37.5 V30.6 A2.5 2.5 0 0 0 32.5 30.6 V37 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M29.7 37 V30.6 A5.3 5.3 0 0 1 40.3 30.6 V37 H37.5 V30.6 A2.5 2.5 0 0 0 32.5 30.6 V37 Z" fill="#FFC83D"/>
    </g>
    <path class="sh" d="M30.6 32.4 H39.4 A2.6 2.6 0 0 1 42 35 V40.2 A2.6 2.6 0 0 1 39.4 42.8 H30.6 A2.6 2.6 0 0 1 28 40.2 V35 A2.6 2.6 0 0 1 30.6 32.4 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M30.6 32.4 H39.4 A2.6 2.6 0 0 1 42 35 V40.2 A2.6 2.6 0 0 1 39.4 42.8 H30.6 A2.6 2.6 0 0 1 28 40.2 V35 A2.6 2.6 0 0 1 30.6 32.4 Z" fill="#FFC83D"/>
    <path d="M33.4 37.5 A1.6 1.6 0 1 0 36.6 37.5 A1.6 1.6 0 1 0 33.4 37.5 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="stand">
    <path class="gap" d="M9.4 20.4 A2.3 2.3 0 0 1 14 20.4 V22 A10 10 0 0 0 34 22 V20.4 A2.3 2.3 0 0 1 38.6 20.4 V22 A14.6 14.6 0 0 1 26.3 36.4 V40 H31 A2.3 2.3 0 0 1 31 44.6 H17 A2.3 2.3 0 0 1 17 40 H21.7 V36.4 A14.6 14.6 0 0 1 9.4 22 Z"/>
    <path d="M9.4 20.4 A2.3 2.3 0 0 1 14 20.4 V22 A10 10 0 0 0 34 22 V20.4 A2.3 2.3 0 0 1 38.6 20.4 V22 A14.6 14.6 0 0 1 26.3 36.4 V40 H31 A2.3 2.3 0 0 1 31 44.6 H17 A2.3 2.3 0 0 1 17 40 H21.7 V36.4 A14.6 14.6 0 0 1 9.4 22 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M24 3.4 H24 A8.4 8.4 0 0 1 32.4 11.8 V21 A8.4 8.4 0 0 1 24 29.4 H24 A8.4 8.4 0 0 1 15.6 21 V11.8 A8.4 8.4 0 0 1 24 3.4 Z"/>
    <path d="M24 3.4 H24 A8.4 8.4 0 0 1 32.4 11.8 V21 A8.4 8.4 0 0 1 24 29.4 H24 A8.4 8.4 0 0 1 15.6 21 V11.8 A8.4 8.4 0 0 1 24 3.4 Z"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="gap" d="M29.7 37 V30.6 A5.3 5.3 0 0 1 40.3 30.6 V37 H37.5 V30.6 A2.5 2.5 0 0 0 32.5 30.6 V37 Z"/>
    <path d="M29.7 37 V30.6 A5.3 5.3 0 0 1 40.3 30.6 V37 H37.5 V30.6 A2.5 2.5 0 0 0 32.5 30.6 V37 Z"/>
    </g>
    <path class="gap" d="M30.6 32.4 H39.4 A2.6 2.6 0 0 1 42 35 V40.2 A2.6 2.6 0 0 1 39.4 42.8 H30.6 A2.6 2.6 0 0 1 28 40.2 V35 A2.6 2.6 0 0 1 30.6 32.4 Z"/>
    <path d="M30.6 32.4 H39.4 A2.6 2.6 0 0 1 42 35 V40.2 A2.6 2.6 0 0 1 39.4 42.8 H30.6 A2.6 2.6 0 0 1 28 40.2 V35 A2.6 2.6 0 0 1 30.6 32.4 Z"/>
    <path class="ko" d="M33.3 37.5 A1.7 1.7 0 1 0 36.7 37.5 A1.7 1.7 0 1 0 33.3 37.5 Z"/>
    </g>`,
  line: `
    <g data-part="stand">
    <path class="s" d="M9.4 20.4 A2.3 2.3 0 0 1 14 20.4 V22 A10 10 0 0 0 34 22 V20.4 A2.3 2.3 0 0 1 38.6 20.4 V22 A14.6 14.6 0 0 1 26.3 36.4 V40 H31 A2.3 2.3 0 0 1 31 44.6 H17 A2.3 2.3 0 0 1 17 40 H21.7 V36.4 A14.6 14.6 0 0 1 9.4 22 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M24 3.4 H24 A8.4 8.4 0 0 1 32.4 11.8 V21 A8.4 8.4 0 0 1 24 29.4 H24 A8.4 8.4 0 0 1 15.6 21 V11.8 A8.4 8.4 0 0 1 24 3.4 Z"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31 34 V30.6 A4 4 0 0 1 39 30.6 V34"/>
    </g>
    <path class="s ac" d="M30.6 32.4 H39.4 A2.6 2.6 0 0 1 42 35 V40.2 A2.6 2.6 0 0 1 39.4 42.8 H30.6 A2.6 2.6 0 0 1 28 40.2 V35 A2.6 2.6 0 0 1 30.6 32.4 Z"/>
    <circle class="dot" cx="35" cy="37.5" r="1.4"/>
    </g>`,
  pen: { 0: [129.2, 7.4], 1: [6.2, 6.2] },
  parts: { stand: null, head: null, mark: null, shackle: "mark" },
  motion: [
    { verb: "press", part: "head", depth: 2, sfx: "click" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
