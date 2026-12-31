// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "book-download", label: "Book download", group: "Reading & notes", story: "Cover lifts, arrow drops in", color: "#7C5CFF", accent: "#2FC274",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#2FC274"/>
    <path d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 38.2 A1.45 1.45 0 0 1 34.15 38.2 Z" fill="#fff"/>
    <path d="M31.39 36.34 A1.45 1.45 0 0 1 33.41 34.26 L36.61 37.36 A1.45 1.45 0 0 1 34.59 39.44 Z" fill="#fff"/>
    <path d="M37.79 34.26 A1.45 1.45 0 0 1 39.81 36.34 L36.61 39.44 A1.45 1.45 0 0 1 34.59 37.36 Z" fill="#fff"/>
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
    <path class="ko" d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 38.2 A1.45 1.45 0 0 1 34.15 38.2 Z"/>
    <path class="ko" d="M31.39 36.34 A1.45 1.45 0 0 1 33.41 34.26 L36.61 37.36 A1.45 1.45 0 0 1 34.59 39.44 Z"/>
    <path class="ko" d="M37.79 34.26 A1.45 1.45 0 0 1 39.81 36.34 L36.61 39.44 A1.45 1.45 0 0 1 34.59 37.36 Z"/>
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
    <path d="M35.6 30.4 L35.6 38.2 M32.4 35.3 L35.6 38.4 M38.8 35.3 L35.6 38.4"/>
    </g>`,
  pen: { 1: "M38.7 37.5 L12.3 37.5", 2: [32.6, 7.4] },
  parts: { pages: null, cover: null, mark: null },
  motion: [
    { verb: "open", part: "cover", hinge: [7, 24], mode: "fold", axis: "x", fold: 0.86, hold: 60, material: "paper" },
    { verb: "slide", part: "mark", by: [0, 3.5], hold: 80, sfx: "drop", delay: 150 },
  ],
};
