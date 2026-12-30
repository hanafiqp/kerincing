// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "book-lock", label: "Book lock", group: "Basic documents", story: "Cover lifts, lock snaps", color: "#7C5CFF", accent: "#FFC83D",
  body: "paper", size: 1.1,
  glass: { front: ["mark"], back: ["pages", "cover"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="pages">
    <path class="sh" d="M12 31 H41 V42.4 A1.6 1.6 0 0 1 39.4 44 H12 A6.5 6.5 0 0 1 12 31 Z" fill="#6049c9" transform="translate(0 1.6)"/>
    <path d="M12 31 H41 V42.4 A1.6 1.6 0 0 1 39.4 44 H12 A6.5 6.5 0 0 1 12 31 Z" fill="#7C5CFF"/>
    <path d="M13.4 35 H37.6 A2.4 2.4 0 0 1 40 37.4 V37.6 A2.4 2.4 0 0 1 37.6 40 H13.4 A2.4 2.4 0 0 1 11 37.6 V37.4 A2.4 2.4 0 0 1 13.4 35 Z" fill="#e2dbff"/>
    </g>
    <g data-part="cover">
    <path class="sh" d="M12 4 H37 A4 4 0 0 1 41 8 V32 A2.6 2.6 0 0 1 38.4 34.6 H12.4 C9.4 34.6 7.4 35.8 6 38 V10 A6 6 0 0 1 12 4 Z" fill="#6049c9" transform="translate(0 1.6)"/>
    <path d="M12 4 H37 A4 4 0 0 1 41 8 V32 A2.6 2.6 0 0 1 38.4 34.6 H12.4 C9.4 34.6 7.4 35.8 6 38 V10 A6 6 0 0 1 12 4 Z" fill="#7C5CFF"/>
    <path d="M16.6 11.4 H30.4 A2.6 2.6 0 0 1 33 14 V17.4 A2.6 2.6 0 0 1 30.4 20 H16.6 A2.6 2.6 0 0 1 14 17.4 V14 A2.6 2.6 0 0 1 16.6 11.4 Z" fill="#e2dbff"/>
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
    <g data-part="pages">
    <path class="gap" d="M12 31 H41 V42.4 A1.6 1.6 0 0 1 39.4 44 H12 A6.5 6.5 0 0 1 12 31 Z"/>
    <path d="M12 31 H41 V42.4 A1.6 1.6 0 0 1 39.4 44 H12 A6.5 6.5 0 0 1 12 31 Z"/>
    <path class="ko" d="M13.4 35 H37.6 A2.4 2.4 0 0 1 40 37.4 V37.6 A2.4 2.4 0 0 1 37.6 40 H13.4 A2.4 2.4 0 0 1 11 37.6 V37.4 A2.4 2.4 0 0 1 13.4 35 Z"/>
    </g>
    <g data-part="cover">
    <path class="gap" d="M12 4 H37 A4 4 0 0 1 41 8 V32 A2.6 2.6 0 0 1 38.4 34.6 H12.4 C9.4 34.6 7.4 35.8 6 38 V10 A6 6 0 0 1 12 4 Z"/>
    <path d="M12 4 H37 A4 4 0 0 1 41 8 V32 A2.6 2.6 0 0 1 38.4 34.6 H12.4 C9.4 34.6 7.4 35.8 6 38 V10 A6 6 0 0 1 12 4 Z"/>
    <path class="ko" d="M16.6 11.4 H30.4 A2.6 2.6 0 0 1 33 14 V17.4 A2.6 2.6 0 0 1 30.4 20 H16.6 A2.6 2.6 0 0 1 14 17.4 V14 A2.6 2.6 0 0 1 16.6 11.4 Z"/>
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
    <g data-part="pages">
    <path class="s" d="M12 31 H41 V42.4 A1.6 1.6 0 0 1 39.4 44 H12 A6.5 6.5 0 0 1 12 31 Z"/>
    <path class="s lt" d="M13.4 35 H37.6 A2.4 2.4 0 0 1 40 37.4 V37.6 A2.4 2.4 0 0 1 37.6 40 H13.4 A2.4 2.4 0 0 1 11 37.6 V37.4 A2.4 2.4 0 0 1 13.4 35 Z"/>
    </g>
    <g data-part="cover">
    <path class="s" d="M12 4 H37 A4 4 0 0 1 41 8 V32 A2.6 2.6 0 0 1 38.4 34.6 H12.4 C9.4 34.6 7.4 35.8 6 38 V10 A6 6 0 0 1 12 4 Z"/>
    <path class="s lt" d="M16.6 11.4 H30.4 A2.6 2.6 0 0 1 33 14 V17.4 A2.6 2.6 0 0 1 30.4 20 H16.6 A2.6 2.6 0 0 1 14 17.4 V14 A2.6 2.6 0 0 1 16.6 11.4 Z"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 1: "M38.7 37.5 L12.3 37.5", 2: [32.6, 7.4] },
  parts: { pages: null, cover: null, mark: null, shackle: "mark" },
  motion: [
    { verb: "open", part: "cover", hinge: [7, 24], mode: "fold", axis: "x", fold: 0.86, hold: 60, material: "paper", sfx: "touch" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
