// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "book-arrow-down", label: "Book arrow down", group: "Basic documents", story: "Cover lifts, arrow darts", color: "#7C5CFF", accent: "#FF8F4A",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c16f43" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF8F4A"/>
    <path d="M35.6 30.5 Q34.15 30.5 34.15 31.95 L34.15 36.85 Q34.15 38.3 35.6 38.3 L35.6 38.3 Q37.05 38.3 37.05 36.85 L37.05 31.95 Q37.05 30.5 35.6 30.5 Z" fill="#fff"/>
    <path d="M39.1 35 Q38.07 33.97 37.05 35 L36.17 35.88 Q35.6 36.45 35.03 35.88 L34.15 35 Q33.13 33.97 32.1 35 L32.1 35 Q31.07 36.03 32.1 37.05 L35.03 39.98 Q35.6 40.55 36.17 39.98 L39.1 37.05 Q40.13 36.03 39.1 35 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M35.6 30.5 Q34.15 30.5 34.15 31.95 L34.15 36.85 Q34.15 38.3 35.6 38.3 L35.6 38.3 Q37.05 38.3 37.05 36.85 L37.05 31.95 Q37.05 30.5 35.6 30.5 Z"/>
    <path class="ko" d="M39.1 35 Q38.07 33.97 37.05 35 L36.17 35.88 Q35.6 36.45 35.03 35.88 L34.15 35 Q33.13 33.97 32.1 35 L32.1 35 Q31.07 36.03 32.1 37.05 L35.03 39.98 Q35.6 40.55 36.17 39.98 L39.1 37.05 Q40.13 36.03 39.1 35 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M35.6 30.5 L35.6 38.3 M39.1 35 L35.6 38.5 L32.1 35"/>
    </g>`,
  pen: { 1: "M38.7 37.5 L12.3 37.5", 2: [32.6, 7.4] },
  parts: { pages: null, cover: null, mark: null },
  motion: [
    { verb: "open", part: "cover", hinge: [7, 24], mode: "fold", axis: "x", fold: 0.86, hold: 60, material: "paper", sfx: "touch" },
    { part: "mark", verb: "slide", by: [0, 3.4], hold: 70, sfx: "fall", delay: 150 },
  ],
};
