// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "file-share", label: "File share", group: "File types & states", story: "Page lifts, share spreads", color: "#4D8BF5", accent: "#FFC83D",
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
    <path d="M37.7 31.6 Q37.3 30.83 36.53 31.23 L30.72 34.23 Q30.01 34.6 30.72 34.97 L36.53 37.97 Q37.3 38.37 37.7 37.6 L37.7 37.6 Q38.1 36.83 37.33 36.43 L34.5 34.97 Q33.79 34.6 34.5 34.23 L37.33 32.77 Q38.1 32.37 37.7 31.6 Z" fill="#fff"/>
    <path d="M36.15 31.6 A1.55 1.55 0 1 0 39.25 31.6 A1.55 1.55 0 1 0 36.15 31.6 Z" fill="#fff"/>
    <path d="M30.35 34.6 A1.55 1.55 0 1 0 33.45 34.6 A1.55 1.55 0 1 0 30.35 34.6 Z" fill="#fff"/>
    <path d="M36.15 37.6 A1.55 1.55 0 1 0 39.25 37.6 A1.55 1.55 0 1 0 36.15 37.6 Z" fill="#fff"/>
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
    <path class="ko" d="M37.7 31.6 Q37.3 30.83 36.53 31.23 L30.72 34.23 Q30.01 34.6 30.72 34.97 L36.53 37.97 Q37.3 38.37 37.7 37.6 L37.7 37.6 Q38.1 36.83 37.33 36.43 L34.5 34.97 Q33.79 34.6 34.5 34.23 L37.33 32.77 Q38.1 32.37 37.7 31.6 Z"/>
    <path class="ko" d="M36.15 31.6 A1.55 1.55 0 1 0 39.25 31.6 A1.55 1.55 0 1 0 36.15 31.6 Z"/>
    <path class="ko" d="M30.35 34.6 A1.55 1.55 0 1 0 33.45 34.6 A1.55 1.55 0 1 0 30.35 34.6 Z"/>
    <path class="ko" d="M36.15 37.6 A1.55 1.55 0 1 0 39.25 37.6 A1.55 1.55 0 1 0 36.15 37.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="s lt" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <circle class="s ac" cx="34.8" cy="34.6" r="8.7"/>
    <path d="M37.7 31.6 L31.9 34.6 L37.7 37.6"/>
    <circle class="s lt" cx="37.7" cy="31.6" r="1.4"/>
    <circle class="s lt" cx="31.9" cy="34.6" r="1.4"/>
    <circle class="s lt" cx="37.7" cy="37.6" r="1.4"/>
    </g>
    </g>`,
  pen: { 0: [0.8, 7.4] },
  parts: { page: null, mark: "page" },
  motion: [
    { verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle" },
    { part: "mark", verb: "pop", scale: 1.3, sfx: "spread", delay: 150 },
  ],
};
