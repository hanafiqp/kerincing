// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "study-desk", label: "Study desk", group: "Home things", story: "A place to think", color: "#C98A3A", accent: "#FFBE2E",
  body: "wood", size: 2.4,
  glass: { front: ["desk"], back: ["lamp"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="lamp">
    <path class="sh" d="M9.1 21 Q10.9 21 10.9 19.2 L10.9 14.87 Q10.9 12.87 12.42 11.57 L15.87 8.61 Q17.24 7.44 16.07 6.08 L15.93 5.92 Q14.76 4.56 13.4 5.73 L8.62 9.82 Q7.1 11.13 7.1 13.13 L7.1 19.2 Q7.1 21 8.9 21 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M9.1 21 Q10.9 21 10.9 19.2 L10.9 14.87 Q10.9 12.87 12.42 11.57 L15.87 8.61 Q17.24 7.44 16.07 6.08 L15.93 5.92 Q14.76 4.56 13.4 5.73 L8.62 9.82 Q7.1 11.13 7.1 13.13 L7.1 19.2 Q7.1 21 8.9 21 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="desk">
    <path class="sh" d="M5 20 H43 A2 2 0 0 1 45 22 V24.4 A2 2 0 0 1 43 26.4 H5 A2 2 0 0 1 3 24.4 V22 A2 2 0 0 1 5 20 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M5 20 H43 A2 2 0 0 1 45 22 V24.4 A2 2 0 0 1 43 26.4 H5 A2 2 0 0 1 3 24.4 V22 A2 2 0 0 1 5 20 Z" fill="#C98A3A"/>
    <path class="sh" d="M6.4 25 H9.6 A1.4 1.4 0 0 1 11 26.4 V42.6 A1.4 1.4 0 0 1 9.6 44 H6.4 A1.4 1.4 0 0 1 5 42.6 V26.4 A1.4 1.4 0 0 1 6.4 25 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M6.4 25 H9.6 A1.4 1.4 0 0 1 11 26.4 V42.6 A1.4 1.4 0 0 1 9.6 44 H6.4 A1.4 1.4 0 0 1 5 42.6 V26.4 A1.4 1.4 0 0 1 6.4 25 Z" fill="#C98A3A"/>
    <path class="sh" d="M28 25 H41 A2 2 0 0 1 43 27 V42 A2 2 0 0 1 41 44 H28 A2 2 0 0 1 26 42 V27 A2 2 0 0 1 28 25 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M28 25 H41 A2 2 0 0 1 43 27 V42 A2 2 0 0 1 41 44 H28 A2 2 0 0 1 26 42 V27 A2 2 0 0 1 28 25 Z" fill="#C98A3A"/>
    <path d="M32 31.4 L37 31.4 M32 38.4 L37 38.4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="lamp">
    <path class="gap" d="M9.1 21 Q10.9 21 10.9 19.2 L10.9 14.87 Q10.9 12.87 12.42 11.57 L15.87 8.61 Q17.24 7.44 16.07 6.08 L15.93 5.92 Q14.76 4.56 13.4 5.73 L8.62 9.82 Q7.1 11.13 7.1 13.13 L7.1 19.2 Q7.1 21 8.9 21 Z"/>
    <path d="M9.1 21 Q10.9 21 10.9 19.2 L10.9 14.87 Q10.9 12.87 12.42 11.57 L15.87 8.61 Q17.24 7.44 16.07 6.08 L15.93 5.92 Q14.76 4.56 13.4 5.73 L8.62 9.82 Q7.1 11.13 7.1 13.13 L7.1 19.2 Q7.1 21 8.9 21 Z"/>
    </g>
    <g data-part="desk">
    <path class="gap" d="M5 20 H43 A2 2 0 0 1 45 22 V24.4 A2 2 0 0 1 43 26.4 H5 A2 2 0 0 1 3 24.4 V22 A2 2 0 0 1 5 20 Z"/>
    <path d="M5 20 H43 A2 2 0 0 1 45 22 V24.4 A2 2 0 0 1 43 26.4 H5 A2 2 0 0 1 3 24.4 V22 A2 2 0 0 1 5 20 Z"/>
    <path class="gap" d="M6.4 25 H9.6 A1.4 1.4 0 0 1 11 26.4 V42.6 A1.4 1.4 0 0 1 9.6 44 H6.4 A1.4 1.4 0 0 1 5 42.6 V26.4 A1.4 1.4 0 0 1 6.4 25 Z"/>
    <path d="M6.4 25 H9.6 A1.4 1.4 0 0 1 11 26.4 V42.6 A1.4 1.4 0 0 1 9.6 44 H6.4 A1.4 1.4 0 0 1 5 42.6 V26.4 A1.4 1.4 0 0 1 6.4 25 Z"/>
    <path class="gap" d="M28 25 H41 A2 2 0 0 1 43 27 V42 A2 2 0 0 1 41 44 H28 A2 2 0 0 1 26 42 V27 A2 2 0 0 1 28 25 Z"/>
    <path d="M28 25 H41 A2 2 0 0 1 43 27 V42 A2 2 0 0 1 41 44 H28 A2 2 0 0 1 26 42 V27 A2 2 0 0 1 28 25 Z"/>
    <path class="ko" d="M32 31.52 Q32 33.02 33.5 33.02 L35.5 33.02 Q37 33.02 37 31.52 L37 31.28 Q37 29.78 35.5 29.78 L33.5 29.78 Q32 29.78 32 31.28 Z"/>
    <path class="ko" d="M32 38.52 Q32 40.02 33.5 40.02 L35.5 40.02 Q37 40.02 37 38.52 L37 38.28 Q37 36.78 35.5 36.78 L33.5 36.78 Q32 36.78 32 38.28 Z"/>
    </g>`,
  line: `
    <g data-part="lamp">
    <path class="s ac" d="M9.1 21 Q10.9 21 10.9 19.2 L10.9 14.87 Q10.9 12.87 12.42 11.57 L15.87 8.61 Q17.24 7.44 16.07 6.08 L15.93 5.92 Q14.76 4.56 13.4 5.73 L8.62 9.82 Q7.1 11.13 7.1 13.13 L7.1 19.2 Q7.1 21 8.9 21 Z"/>
    </g>
    <g data-part="desk">
    <path class="s" d="M5 20 H43 A2 2 0 0 1 45 22 V24.4 A2 2 0 0 1 43 26.4 H5 A2 2 0 0 1 3 24.4 V22 A2 2 0 0 1 5 20 Z"/>
    <path class="s" d="M6.4 25 H9.6 A1.4 1.4 0 0 1 11 26.4 V42.6 A1.4 1.4 0 0 1 9.6 44 H6.4 A1.4 1.4 0 0 1 5 42.6 V26.4 A1.4 1.4 0 0 1 6.4 25 Z"/>
    <path class="s" d="M28 25 H41 A2 2 0 0 1 43 27 V42 A2 2 0 0 1 41 44 H28 A2 2 0 0 1 26 42 V27 A2 2 0 0 1 28 25 Z"/>
    <path d="M32 31.4 L37 31.4 M32 38.4 L37 38.4"/>
    </g>`,
  pen: { 0: "M9 21 L9 15 Q9 12 11.28 10.05 L16 6", 1: "M4.3 23.2 L43.7 23.2", 2: "M8 26.3 L8 42.7", 3: [20, 6.2] },
  parts: { lamp: null, desk: null },
  motion: [
    { verb: "press", part: "desk", depth: 1.8, sfx: "chop" },
    { verb: "slide", part: "lamp", by: [0, -1.4], hold: 50, sfx: "none" },
  ],
};
