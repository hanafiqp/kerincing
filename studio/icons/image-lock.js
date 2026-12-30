// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "image-lock", label: "Image lock", group: "Basic documents", story: "Sun hops, lock snaps", color: "#3F9BFF", accent: "#FFC83D",
  body: "paper", size: 0.9,
  glass: { front: ["mark"], back: ["frame", "sun"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 6 H35 A6 6 0 0 1 41 12 V32 A6 6 0 0 1 35 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M10 6 H35 A6 6 0 0 1 41 12 V32 A6 6 0 0 1 35 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z" fill="#3F9BFF"/>
    <path d="M8.8 30.8 L15.4 21.8 Q17 20 18.8 21.6 L23.4 26 L27 22.2 Q28.6 20.6 30.2 22.2 L36 28.6 V30 A2.8 2.8 0 0 1 33.2 32.8 H10.8 Q7.6 32.8 8.8 30.8 Z" fill="#d5e9ff"/>
    </g>
    <g data-part="sun">
    <path d="M10 14.4 A3.4 3.4 0 1 0 16.8 14.4 A3.4 3.4 0 1 0 10 14.4 Z" fill="#FFE08A"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="sh" d="M30.5 37.4 V31 A5.3 5.3 0 0 1 41.1 31 V37.4 H38.3 V31 A2.5 2.5 0 0 0 33.3 31 V37.4 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M30.5 37.4 V31 A5.3 5.3 0 0 1 41.1 31 V37.4 H38.3 V31 A2.5 2.5 0 0 0 33.3 31 V37.4 Z" fill="#FFC83D"/>
    </g>
    <path class="sh" d="M31.4 32.8 H40.2 A2.6 2.6 0 0 1 42.8 35.4 V40.6 A2.6 2.6 0 0 1 40.2 43.2 H31.4 A2.6 2.6 0 0 1 28.8 40.6 V35.4 A2.6 2.6 0 0 1 31.4 32.8 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M31.4 32.8 H40.2 A2.6 2.6 0 0 1 42.8 35.4 V40.6 A2.6 2.6 0 0 1 40.2 43.2 H31.4 A2.6 2.6 0 0 1 28.8 40.6 V35.4 A2.6 2.6 0 0 1 31.4 32.8 Z" fill="#FFC83D"/>
    <path d="M34.2 37.9 A1.6 1.6 0 1 0 37.4 37.9 A1.6 1.6 0 1 0 34.2 37.9 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 6 H35 A6 6 0 0 1 41 12 V32 A6 6 0 0 1 35 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z"/>
    <path d="M10 6 H35 A6 6 0 0 1 41 12 V32 A6 6 0 0 1 35 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z"/>
    <path class="ko" d="M8.8 30.8 L15.4 21.8 Q17 20 18.8 21.6 L23.4 26 L27 22.2 Q28.6 20.6 30.2 22.2 L36 28.6 V30 A2.8 2.8 0 0 1 33.2 32.8 H10.8 Q7.6 32.8 8.8 30.8 Z"/>
    </g>
    <g data-part="sun">
    <path class="ko" d="M10 14.4 A3.4 3.4 0 1 0 16.8 14.4 A3.4 3.4 0 1 0 10 14.4 Z"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="gap" d="M30.5 37.4 V31 A5.3 5.3 0 0 1 41.1 31 V37.4 H38.3 V31 A2.5 2.5 0 0 0 33.3 31 V37.4 Z"/>
    <path d="M30.5 37.4 V31 A5.3 5.3 0 0 1 41.1 31 V37.4 H38.3 V31 A2.5 2.5 0 0 0 33.3 31 V37.4 Z"/>
    </g>
    <path class="gap" d="M31.4 32.8 H40.2 A2.6 2.6 0 0 1 42.8 35.4 V40.6 A2.6 2.6 0 0 1 40.2 43.2 H31.4 A2.6 2.6 0 0 1 28.8 40.6 V35.4 A2.6 2.6 0 0 1 31.4 32.8 Z"/>
    <path d="M31.4 32.8 H40.2 A2.6 2.6 0 0 1 42.8 35.4 V40.6 A2.6 2.6 0 0 1 40.2 43.2 H31.4 A2.6 2.6 0 0 1 28.8 40.6 V35.4 A2.6 2.6 0 0 1 31.4 32.8 Z"/>
    <path class="ko" d="M34.1 37.9 A1.7 1.7 0 1 0 37.5 37.9 A1.7 1.7 0 1 0 34.1 37.9 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 6 H35 A6 6 0 0 1 41 12 V32 A6 6 0 0 1 35 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z"/>
    <path class="s lt" d="M8.8 30.8 L15.4 21.8 Q17 20 18.8 21.6 L23.4 26 L27 22.2 Q28.6 20.6 30.2 22.2 L36 28.6 V30 A2.8 2.8 0 0 1 33.2 32.8 H10.8 Q7.6 32.8 8.8 30.8 Z"/>
    </g>
    <g data-part="sun">
    <path class="s lt" d="M10 14.4 A3.4 3.4 0 1 0 16.8 14.4 A3.4 3.4 0 1 0 10 14.4 Z"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.8 34.4 V31 A4 4 0 0 1 39.8 31 V34.4"/>
    </g>
    <path class="s ac" d="M31.4 32.8 H40.2 A2.6 2.6 0 0 1 42.8 35.4 V40.6 A2.6 2.6 0 0 1 40.2 43.2 H31.4 A2.6 2.6 0 0 1 28.8 40.6 V35.4 A2.6 2.6 0 0 1 31.4 32.8 Z"/>
    <circle class="dot" cx="35.8" cy="37.9" r="1.4"/>
    </g>`,
  pen: { 0: [36.2, 7.4] },
  parts: { frame: null, sun: null, mark: null, shackle: "mark" },
  motion: [
    { verb: "slide", part: "sun", by: [14, 0], hold: 100, sfx: "shutter" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
