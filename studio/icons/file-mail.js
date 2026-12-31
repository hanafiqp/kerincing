// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "file-mail", label: "File mail", group: "File types & states", story: "Page lifts, letter hops", color: "#4D8BF5", accent: "#FFC83D",
  body: "paper", size: 0.9,
  glass: { front: ["mark"], back: ["page"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z" fill="#3d6cc2" transform="translate(0 1.6)"/>
    <path d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z" fill="#4D8BF5"/>
    <path d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z" fill="#d8e5fd"/>
    <g data-part="mark">
    <path class="sh" d="M26.1 34.6 A8.7 8.7 0 1 0 43.5 34.6 A8.7 8.7 0 1 0 26.1 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.1 34.6 A8.7 8.7 0 1 0 43.5 34.6 A8.7 8.7 0 1 0 26.1 34.6 Z" fill="#FFC83D"/>
    <path d="M31.5 31.2 H38.1 A1.2 1.2 0 0 1 39.3 32.4 V36.8 A1.2 1.2 0 0 1 38.1 38 H31.5 A1.2 1.2 0 0 1 30.3 36.8 V32.4 A1.2 1.2 0 0 1 31.5 31.2 Z M37.7 33.2 Q37.16 32.48 36.44 33.03 L35.12 34.03 Q34.8 34.27 34.48 34.03 L33.16 33.03 Q32.44 32.48 31.9 33.2 L31.9 33.2 Q31.36 33.92 32.07 34.46 L34.48 36.29 Q34.8 36.53 35.12 36.29 L37.53 34.46 Q38.24 33.92 37.7 33.2 Z" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="ko" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <path class="gap" d="M26.1 34.6 A8.7 8.7 0 1 0 43.5 34.6 A8.7 8.7 0 1 0 26.1 34.6 Z"/>
    <path d="M26.1 34.6 A8.7 8.7 0 1 0 43.5 34.6 A8.7 8.7 0 1 0 26.1 34.6 Z"/>
    <path class="ko" d="M31.5 31.2 H38.1 A1.2 1.2 0 0 1 39.3 32.4 V36.8 A1.2 1.2 0 0 1 38.1 38 H31.5 A1.2 1.2 0 0 1 30.3 36.8 V32.4 A1.2 1.2 0 0 1 31.5 31.2 Z M37.7 33.2 Q37.16 32.48 36.44 33.03 L35.12 34.03 Q34.8 34.27 34.48 34.03 L33.16 33.03 Q32.44 32.48 31.9 33.2 L31.9 33.2 Q31.36 33.92 32.07 34.46 L34.48 36.29 Q34.8 36.53 35.12 36.29 L37.53 34.46 Q38.24 33.92 37.7 33.2 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="s lt" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <circle class="s ac" cx="34.8" cy="34.6" r="8.7"/>
    <path class="s lt" d="M31.5 31.2 H38.1 A1.2 1.2 0 0 1 39.3 32.4 V36.8 A1.2 1.2 0 0 1 38.1 38 H31.5 A1.2 1.2 0 0 1 30.3 36.8 V32.4 A1.2 1.2 0 0 1 31.5 31.2 Z"/>
    <path d="M31.9 33.2 L34.8 35.4 L37.7 33.2"/>
    </g>
    </g>`,
  pen: { 0: [0.8, 7.4] },
  parts: { page: null, mark: "page" },
  motion: [
    { verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle" },
    { part: "mark", verb: "slide", by: [0, -2.6], hold: 70, sfx: "rustle", delay: 150 },
  ],
};
