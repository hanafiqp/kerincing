// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "heart-lock", label: "Heart lock", group: "Interface", story: "Heart beats, lock snaps", color: "#FF4D7D", accent: "#FFC83D",
  body: "creature", size: 0.6,
  glass: { front: ["mark"], back: ["heart"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="heart">
    <path class="sh" d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z" fill="#c13e69" transform="translate(0 1.6)"/>
    <path d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z" fill="#FF4D7D"/>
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
    <g data-part="heart">
    <path class="gap" d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z"/>
    <path d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z"/>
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
    <g data-part="heart">
    <path class="s" d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.8 34.4 V31 A4 4 0 0 1 39.8 31 V34.4"/>
    </g>
    <path class="s ac" d="M31.4 32.8 H40.2 A2.6 2.6 0 0 1 42.8 35.4 V40.6 A2.6 2.6 0 0 1 40.2 43.2 H31.4 A2.6 2.6 0 0 1 28.8 40.6 V35.4 A2.6 2.6 0 0 1 31.4 32.8 Z"/>
    <circle class="dot" cx="35.8" cy="37.9" r="1.4"/>
    </g>`,
  pen: { 0: [78.8, 7.4] },
  parts: { heart: null, mark: null, shackle: "mark" },
  motion: [
    { verb: "pop", part: "heart", scale: 1.12, tone: "beat", beats: 2, gap: 190 },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
