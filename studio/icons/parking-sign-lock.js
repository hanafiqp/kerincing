// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "parking-sign-lock", label: "Parking sign lock", group: "Building actions", story: "Sign sways, lock snaps", color: "#4A90FF", accent: "#FFC83D", accent2: "#7C8DB5",
  body: "metal", size: 1.2,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="all">
    <g data-part="pole">
    <path class="sh" d="M21.5 32 A2.5 2.5 0 0 1 26.5 32 L26.5 45 A2.5 2.5 0 0 1 21.5 45 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M21.5 32 A2.5 2.5 0 0 1 26.5 32 L26.5 45 A2.5 2.5 0 0 1 21.5 45 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="sign">
    <path class="sh" d="M13 3 H35 A6 6 0 0 1 41 9 V28 A6 6 0 0 1 35 34 H13 A6 6 0 0 1 7 28 V9 A6 6 0 0 1 13 3 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M13 3 H35 A6 6 0 0 1 41 9 V28 A6 6 0 0 1 35 34 H13 A6 6 0 0 1 7 28 V9 A6 6 0 0 1 13 3 Z" fill="#4A90FF"/>
    <path d="M20 28 L20 9.6 L26 9.6 L29.6 12 L29.6 17 L26 19.6 L20 19.6" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="sh" d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#FFC83D"/>
    </g>
    <path class="sh" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#FFC83D"/>
    <path d="M34 38.1 A1.6 1.6 0 1 0 37.2 38.1 A1.6 1.6 0 1 0 34 38.1 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="all">
    <g data-part="pole">
    <path class="gap" d="M21.5 32 A2.5 2.5 0 0 1 26.5 32 L26.5 45 A2.5 2.5 0 0 1 21.5 45 Z"/>
    <path d="M21.5 32 A2.5 2.5 0 0 1 26.5 32 L26.5 45 A2.5 2.5 0 0 1 21.5 45 Z"/>
    </g>
    <g data-part="sign">
    <path class="gap" d="M13 3 H35 A6 6 0 0 1 41 9 V28 A6 6 0 0 1 35 34 H13 A6 6 0 0 1 7 28 V9 A6 6 0 0 1 13 3 Z"/>
    <path d="M13 3 H35 A6 6 0 0 1 41 9 V28 A6 6 0 0 1 35 34 H13 A6 6 0 0 1 7 28 V9 A6 6 0 0 1 13 3 Z"/>
    <path class="ko" d="M20.16 28 Q22.16 28 22.16 26 L22.16 12.56 Q22.16 11.76 22.96 11.76 L24.55 11.76 Q25.35 11.76 26.01 12.2 L26.77 12.71 Q27.44 13.16 27.44 13.96 L27.44 15.1 Q27.44 15.9 26.79 16.36 L25.95 16.97 Q25.3 17.44 24.5 17.44 L22 17.44 Q20 17.44 20 19.44 L20 19.76 Q20 21.76 22 21.76 L25.9 21.76 Q26.7 21.76 27.35 21.29 L31.11 18.57 Q31.76 18.1 31.76 17.3 L31.76 11.64 Q31.76 10.84 31.09 10.4 L27.32 7.88 Q26.65 7.44 25.85 7.44 L18.64 7.44 Q17.84 7.44 17.84 8.24 L17.84 26 Q17.84 28 19.84 28 Z"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="gap" d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z"/>
    <path d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z"/>
    </g>
    <path class="gap" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <path d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <path class="ko" d="M33.9 38.1 A1.7 1.7 0 1 0 37.3 38.1 A1.7 1.7 0 1 0 33.9 38.1 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="all">
    <g data-part="pole">
    <path class="s a2" d="M21.5 32 A2.5 2.5 0 0 1 26.5 32 L26.5 45 A2.5 2.5 0 0 1 21.5 45 Z"/>
    </g>
    <g data-part="sign">
    <path class="s" d="M13 3 H35 A6 6 0 0 1 41 9 V28 A6 6 0 0 1 35 34 H13 A6 6 0 0 1 7 28 V9 A6 6 0 0 1 13 3 Z"/>
    <path d="M20 28 L20 9.6 L26 9.6 L29.6 12 L29.6 17 L26 19.6 L20 19.6"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: "M24 31 L24 46", 1: [33.2, 7.4] },
  parts: { base: null, all: "base", pole: "all", sign: "all", mark: null, shackle: "mark" },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "clink", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
