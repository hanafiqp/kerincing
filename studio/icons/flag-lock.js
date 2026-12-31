// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "flag-lock", label: "Flag lock", group: "Goals & flags", story: "Flag waves, lock snaps", color: "#FF5263", accent: "#FFC83D", accent2: "#8C99AA",
  body: "cloth", size: 1.2,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="cloth">
    <path class="sh" d="M11 7 C17 3.6 22 4.6 26.4 7 C31 9.4 35.6 9.4 40.4 7.4 A1.8 1.8 0 0 1 43 9 V25.4 A3 3 0 0 1 41.2 28.2 C36 30.4 31 30.2 26.4 27.8 C22 25.6 17 25 11 28 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M11 7 C17 3.6 22 4.6 26.4 7 C31 9.4 35.6 9.4 40.4 7.4 A1.8 1.8 0 0 1 43 9 V25.4 A3 3 0 0 1 41.2 28.2 C36 30.4 31 30.2 26.4 27.8 C22 25.6 17 25 11 28 Z" fill="#FF5263"/>
    </g>
    <g data-part="pole">
    <path class="sh" d="M8.4 3.4 H8.8 A3 3 0 0 1 11.8 6.4 V41.6 A3 3 0 0 1 8.8 44.6 H8.4 A3 3 0 0 1 5.4 41.6 V6.4 A3 3 0 0 1 8.4 3.4 Z" fill="#6c768a" transform="translate(0 1.6)"/>
    <path d="M8.4 3.4 H8.8 A3 3 0 0 1 11.8 6.4 V41.6 A3 3 0 0 1 8.8 44.6 H8.4 A3 3 0 0 1 5.4 41.6 V6.4 A3 3 0 0 1 8.4 3.4 Z" fill="#8C99AA"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="sh" d="M30.7 37 V30.6 A5.3 5.3 0 0 1 41.3 30.6 V37 H38.5 V30.6 A2.5 2.5 0 0 0 33.5 30.6 V37 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M30.7 37 V30.6 A5.3 5.3 0 0 1 41.3 30.6 V37 H38.5 V30.6 A2.5 2.5 0 0 0 33.5 30.6 V37 Z" fill="#FFC83D"/>
    </g>
    <path class="sh" d="M31.6 32.4 H40.4 A2.6 2.6 0 0 1 43 35 V40.2 A2.6 2.6 0 0 1 40.4 42.8 H31.6 A2.6 2.6 0 0 1 29 40.2 V35 A2.6 2.6 0 0 1 31.6 32.4 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M31.6 32.4 H40.4 A2.6 2.6 0 0 1 43 35 V40.2 A2.6 2.6 0 0 1 40.4 42.8 H31.6 A2.6 2.6 0 0 1 29 40.2 V35 A2.6 2.6 0 0 1 31.6 32.4 Z" fill="#FFC83D"/>
    <path d="M34.4 37.5 A1.6 1.6 0 1 0 37.6 37.5 A1.6 1.6 0 1 0 34.4 37.5 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="cloth">
    <path class="gap" d="M11 7 C17 3.6 22 4.6 26.4 7 C31 9.4 35.6 9.4 40.4 7.4 A1.8 1.8 0 0 1 43 9 V25.4 A3 3 0 0 1 41.2 28.2 C36 30.4 31 30.2 26.4 27.8 C22 25.6 17 25 11 28 Z"/>
    <path d="M11 7 C17 3.6 22 4.6 26.4 7 C31 9.4 35.6 9.4 40.4 7.4 A1.8 1.8 0 0 1 43 9 V25.4 A3 3 0 0 1 41.2 28.2 C36 30.4 31 30.2 26.4 27.8 C22 25.6 17 25 11 28 Z"/>
    </g>
    <g data-part="pole">
    <path class="gap" d="M8.4 3.4 H8.8 A3 3 0 0 1 11.8 6.4 V41.6 A3 3 0 0 1 8.8 44.6 H8.4 A3 3 0 0 1 5.4 41.6 V6.4 A3 3 0 0 1 8.4 3.4 Z"/>
    <path d="M8.4 3.4 H8.8 A3 3 0 0 1 11.8 6.4 V41.6 A3 3 0 0 1 8.8 44.6 H8.4 A3 3 0 0 1 5.4 41.6 V6.4 A3 3 0 0 1 8.4 3.4 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="gap" d="M30.7 37 V30.6 A5.3 5.3 0 0 1 41.3 30.6 V37 H38.5 V30.6 A2.5 2.5 0 0 0 33.5 30.6 V37 Z"/>
    <path d="M30.7 37 V30.6 A5.3 5.3 0 0 1 41.3 30.6 V37 H38.5 V30.6 A2.5 2.5 0 0 0 33.5 30.6 V37 Z"/>
    </g>
    <path class="gap" d="M31.6 32.4 H40.4 A2.6 2.6 0 0 1 43 35 V40.2 A2.6 2.6 0 0 1 40.4 42.8 H31.6 A2.6 2.6 0 0 1 29 40.2 V35 A2.6 2.6 0 0 1 31.6 32.4 Z"/>
    <path d="M31.6 32.4 H40.4 A2.6 2.6 0 0 1 43 35 V40.2 A2.6 2.6 0 0 1 40.4 42.8 H31.6 A2.6 2.6 0 0 1 29 40.2 V35 A2.6 2.6 0 0 1 31.6 32.4 Z"/>
    <path class="ko" d="M34.3 37.5 A1.7 1.7 0 1 0 37.7 37.5 A1.7 1.7 0 1 0 34.3 37.5 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="cloth">
    <path class="s" d="M11 7 C17 3.6 22 4.6 26.4 7 C31 9.4 35.6 9.4 40.4 7.4 A1.8 1.8 0 0 1 43 9 V25.4 A3 3 0 0 1 41.2 28.2 C36 30.4 31 30.2 26.4 27.8 C22 25.6 17 25 11 28 Z"/>
    </g>
    <g data-part="pole">
    <path class="s a2" d="M8.4 3.4 H8.8 A3 3 0 0 1 11.8 6.4 V41.6 A3 3 0 0 1 8.8 44.6 H8.4 A3 3 0 0 1 5.4 41.6 V6.4 A3 3 0 0 1 8.4 3.4 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M32 34 V30.6 A4 4 0 0 1 40 30.6 V34"/>
    </g>
    <path class="s ac" d="M31.6 32.4 H40.4 A2.6 2.6 0 0 1 43 35 V40.2 A2.6 2.6 0 0 1 40.4 42.8 H31.6 A2.6 2.6 0 0 1 29 40.2 V35 A2.6 2.6 0 0 1 31.6 32.4 Z"/>
    <circle class="dot" cx="36" cy="37.5" r="1.4"/>
    </g>`,
  pen: { 0: [36.2, 7.3], 1: "M8.6 4.7 L8.6 43.3" },
  parts: { base: null, cloth: "base", pole: "base", mark: null, shackle: "mark" },
  motion: [
    { verb: "ring", part: "cloth", pivot: [9, 18], amp: 7, cycles: 2, tone: "none", sfx: "rustle" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
