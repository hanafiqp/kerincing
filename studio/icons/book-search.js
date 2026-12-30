// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "book-search", label: "Book search", group: "Basic documents", story: "Cover lifts, lens looks round", color: "#7C5CFF", accent: "#46C8FF",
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
    <path class="sh" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#46C8FF"/>
    <path class="sh" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#46C8FF"/>
    <path d="M30.17 33 A3.83 3.83 0 1 0 37.83 33 A3.83 3.83 0 1 0 30.17 33 Z" fill="#fff"/>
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
    <path class="gap" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path class="gap" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path class="ko" d="M30.37 33 A3.63 3.63 0 1 0 37.63 33 A3.63 3.63 0 1 0 30.37 33 Z"/>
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
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 1: "M38.7 37.5 L12.3 37.5", 2: [32.6, 7.4], 4: "M39.2 38.2 L43.15 42.15" },
  parts: { pages: null, cover: null, mark: null },
  motion: [
    { verb: "open", part: "cover", hinge: [7, 24], mode: "fold", axis: "x", fold: 0.86, hold: 60, material: "paper", sfx: "touch" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
